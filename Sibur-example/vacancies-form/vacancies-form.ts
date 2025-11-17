import { ComponentProps } from '@/base/component';
import {
    emit,
    getBreakpoint,
    getComponent,
    getComponents,
    getDeviceType,
    isTouchDevice,
    listen,
    resize,
    unlisten,
} from '@/js/helpers/helpers';
import VacanciesFilters from '@/components/blocks/vacancies-filters/vacancies-filters';
import FilterBase, { FilterResponse } from '@/js/base/filter';
import barba, { Trigger } from '@barba/core';
import VacanciesResult from '@/components/blocks/vacancies-result/vacancies-result';
import { animateController, onlyScroll, header, modalController } from '@/js/common';
import { Subscription } from 'rxjs';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import Header from '@/components/common/header/header';
import { metrika } from '@/js/common';
import VacanciesList from '@/components/blocks/vacancies-list/vacancies-list';
import Select from '@/components/ui/select/select';

export interface FilterResponseVacancies extends FilterResponse {
    isLast?: boolean;
    result: number | string;
}

export default class VacanciesForm extends FilterBase {
    static readonly classes = {
        pinned: '_pinned',
        loading: 'loading',
    };

    static readonly events = {
        urlUpdated: 'vacanciesForm:urlUpdated',
    };

    formTop: HTMLElement | null;
    formTitle: HTMLElement | null;
    formList: HTMLElement;
    vacanciesList: VacanciesList | null;
    formResults: VacanciesResult[] = [];
    listStub: HTMLTemplateElement | null;
    filters: VacanciesFilters;
    showMoreCounter = 1;
    isLast: boolean;
    bottomElement: HTMLElement;
    resizeSubscriber: Subscription;
    rootScrollTrigger?: ScrollTrigger;
    betweenScrollTriggerCheckBottom?: ScrollTrigger;
    betweenScrollTriggerCheckTop?: ScrollTrigger;
    skipSetPositions: boolean;
    pageHead: HTMLElement;
    scrollTopTimeout: number;
    skipOnLeaveRootScrollTrigger = false;
    touchScrollIsLocked = false;
    scrollY = window.scrollY;
    submitBtn: HTMLButtonElement | null;
    select?: Select;
    selectElem: ComponentProps<HTMLElement> | null;

    constructor(element: ComponentProps<HTMLElement>) {
        super(element);

        const queryParams = new URL(window.location.href).searchParams;

        if (queryParams.has('show-more')) {
            this.showMoreCounter = +queryParams.get('show-more')!;
        }

        this.pageHead = this.nRoot.querySelector('.page-head')!;
        this.formTop = this.getElement('top');
        this.formTitle = this.getElement('title');
        this.formList = this.getElement('list')!;
        this.bottomElement = this.getElement('bottom')!;
        this.submitBtn = this.getElement('submit');
        this.listStub = this.nRoot.querySelector('template.list-stub');
        this.selectElem = getComponent('select', this.nRoot);
        this.resizeSubscriber = resize(
            {
                desktop: this.onDesktop,
                mobile: this.onMobile,
            },
            {
                initial: true,
            }
        );
        getComponents('vacancies-result', this.nRoot).forEach((component) =>
            this.formResults.push(new VacanciesResult(component))
        );
        this.isLast = this.formList.querySelectorAll('.search-result-link').length === this.formResults[0].getValue();
        const filters = getComponent('vacancies-filters', this.nRoot);
        if (filters?.component && this.dynamicTags) {
            this.filters = new VacanciesFilters(filters, { tags: this.dynamicTags, parent: this.nRoot });
        }
        const vacanciesList = getComponent('vacancies-list', this.nRoot);

        if (vacanciesList) {
            this.vacanciesList = new VacanciesList(vacanciesList);
            this.vacanciesList.init();
        }

        header.nRoot.classList.add(Header.classes.headerStatic);

        this.submitBtn?.addEventListener('click', this.onSubmitClick);

        if (this.selectElem) {
            this.select = new Select(this.selectElem, []);

            listen('form:checkBindElements', this.onCityFilterSelect, this.selectElem?.component);
            if (!isTouchDevice() || getDeviceType() === 'desktop') {
                listen('animateController:animationEnd', this.onTitleAnimationEnd);
            } else {
                this.onTitleAnimationEndMobile();
            }
        }

        /** без setTimeout неверно инициализируется scrollTrigger */
        setTimeout(() => {
            this.initRootScrollTrigger();
            this.setRelative();
        }, 200);
    }

    onTitleAnimationEnd = () => {
        if (this.select) {
            // Дожидаемся пока отработают все анимации, иначе выглядит неконсистентно
            setTimeout(() => {
                // даем анимироваться последнему слову и заменяем его на компонент select
                const wordsToReplace = this.formTitle!.dataset.titleToReplace?.split(' ');
                const titleWords = this.formTitle!.querySelectorAll<HTMLElement>('div');
                titleWords.forEach((elem) => {
                    if (wordsToReplace?.includes(elem.innerHTML)) {
                        elem.style.display = 'none';
                    }
                });
                this.select!.nRoot.style.display = 'block';
            }, 1000);
        }
    };

    onTitleAnimationEndMobile() {
        if (this.select) {
            this.formTitle!.innerHTML = this.formTitle!.innerHTML.split(' ').slice(0, -1).join(' ');
            this.select.nRoot.style.display = 'block';
        }
    }

    onDesktop = () => {
        this.updateHeight();
        this.refreshScrollTriggersBetween();
        this.rebootScrollTriggersBetween(0);
        this.refreshRootScrollTrigger();
    };

    onMobile = () => {
        this.bottomElement.style.minHeight = '';
        this.filters.resetFiltersPosition();
        this.killScrollTriggersBetween();
        onlyScroll.removeEventListener('changeDirectionY', this.onChangeDirectionY);
    };

    onLeaveBackRoot = () => {
        this.filters.nRoot.style.top = '0';
        this.filters.nRoot.style.position = 'relative';
    };

    onCityFilterSelect = (event: CustomEvent<{ redirectId: string }> | undefined) => {
        if (!event) {
            return;
        }

        const { redirectId } = event.detail || {};

        this.redirectToPreselectedCity(redirectId, event);
    };

    initRootScrollTrigger = () => {
        this.rootScrollTrigger = ScrollTrigger.create({
            trigger: this.bottomElement,
            start: () => `top ${this.getCssVarFiltersTop() + 20}px`,
            end: () => `bottom ${window.innerHeight - 50}px`,
            onLeave: () => {
                if (this.skipOnLeaveRootScrollTrigger) return;

                onlyScroll.removeEventListener('changeDirectionY', this.onChangeDirectionY);
                this.onListScroll();
                const isDesktop = getDeviceType() === 'desktop';

                if (isDesktop && this.isLast) {
                    this.setAbsolute();
                    setTimeout(this.setAbsolute, 200);
                }
            },
            onLeaveBack: () => {
                const isDesktop = getDeviceType() === 'desktop';

                if (isDesktop) {
                    this.onLeaveBackRoot();
                    setTimeout(this.onLeaveBackRoot, 200);
                }
            },
        });
    };

    refreshRootScrollTrigger = () => {
        this.rootScrollTrigger?.disable();
        this.rootScrollTrigger?.refresh();
        /** т.к. scrollTrigger?.refresh асинхронный метод, добавляем setTimeout для вынесения в очередь задач */
        setTimeout(() => this.rootScrollTrigger?.enable());
    };

    killRootScrollTrigger = () => {
        this.rootScrollTrigger?.kill();
    };

    initScrollTriggersBetween = () => {
        this.betweenScrollTriggerCheckBottom = ScrollTrigger.create({
            trigger: this.filters.nRoot,
            start: 'bottom bottom',
            end: 'bottom bottom',
            onEnter: () => {
                if (this.skipSetPositions) return;

                this.setFixed();
                onlyScroll.removeEventListener('changeDirectionY', this.onChangeDirectionY);
                onlyScroll.addEventListener('changeDirectionY', this.onChangeDirectionY, { once: true });
            },
        });

        this.betweenScrollTriggerCheckTop = ScrollTrigger.create({
            trigger: this.filters.nRoot,
            start: () => `top ${this.getCssVarFiltersTop() + 15}px`,
            onLeaveBack: () => {
                if (this.skipSetPositions) return;

                this.setFixed(true);
                onlyScroll.removeEventListener('changeDirectionY', this.onChangeDirectionY);
                onlyScroll.addEventListener('changeDirectionY', this.onChangeDirectionY, { once: true });
            },
        });
    };

    rebootScrollTriggersBetween = (timeout = 100) => {
        this.skipSetPositions = true;
        this.killScrollTriggersBetween();
        this.initScrollTriggersBetween();
        setTimeout(() => (this.skipSetPositions = false), timeout);
    };

    refreshScrollTriggersBetween = () => {
        this.betweenScrollTriggerCheckTop?.disable();
        this.betweenScrollTriggerCheckBottom?.disable();
        this.betweenScrollTriggerCheckTop?.refresh();
        this.betweenScrollTriggerCheckBottom?.refresh();
        setTimeout(() => {
            this.betweenScrollTriggerCheckTop?.enable();
            this.betweenScrollTriggerCheckBottom?.enable();
        });
    };

    killScrollTriggersBetween = () => {
        this.betweenScrollTriggerCheckTop?.kill();
        this.betweenScrollTriggerCheckBottom?.kill();
    };

    setAbsolute = () => {
        const isDesktop = getDeviceType() === 'desktop';

        if (!isDesktop) return;

        this.filters.nRoot.style.top = `auto`;
        this.filters.nRoot.style.bottom = '0';
        this.filters.nRoot.style.position = 'absolute';
        this.rebootScrollTriggersBetween(200);
    };

    setRelative = () => {
        const isDesktop = getDeviceType() === 'desktop';

        if (!isDesktop) return;

        const offsetTop =
            this.filters.nRoot.getBoundingClientRect().top - this.bottomElement.getBoundingClientRect().top;
        this.filters.nRoot.style.top = `${offsetTop < 0 ? 0 : offsetTop}px`;
        this.filters.nRoot.style.position = 'relative';
    };

    setFixed = (top = false) => {
        const isDesktop = getDeviceType() === 'desktop';

        if (!isDesktop) return;

        this.filters.nRoot.style.top = top
            ? `${this.getCssVarFiltersTop()}px`
            : `${window.innerHeight - this.filters.nRoot.getBoundingClientRect().height}px`;
        this.filters.nRoot.style.left = 'auto';
        this.filters.nRoot.style.bottom = top ? '' : '0';
        this.filters.nRoot.style.position = 'sticky';
    };

    getCssVarFiltersTop = () => {
        switch (getBreakpoint()) {
            case 'xl':
                return 125;
            case 'xxl':
                return 150;
            case 'fhd':
                return 185;
            default:
                return 0;
        }
    };

    onChangeDirectionY = () => {
        this.setRelative();
        this.refreshScrollTriggersBetween();
    };

    onScrollEnd = () => {
        clearTimeout(this.scrollTopTimeout);
        this.scrollTopTimeout = window.setTimeout(() => {
            this.skipOnLeaveRootScrollTrigger = false;
            this.rootScrollTrigger?.refresh();
            this.rebootScrollTriggersBetween();
            window.removeEventListener('scroll', this.onScrollEnd);

            if (!this.filters.isModalOpened) {
                onlyScroll.isLocked = false;
                onlyScroll.sync();
            }

            onlyScroll.sync();
        }, 200);
    };

    stopTouchMove = (e: Event) => {
        if (e.cancelable) {
            e.preventDefault();
        }
    };

    stopScroll = () => {
        window.scrollTo({ top: this.scrollY });
    };

    lockTouchMove = () => {
        if (!this.touchScrollIsLocked) {
            document.addEventListener('touchmove', this.stopTouchMove, { passive: false });
            document.addEventListener('scroll', this.stopScroll);
            this.touchScrollIsLocked = true;
        }
    };

    unlockTouchMove = () => {
        if (this.touchScrollIsLocked) {
            document.removeEventListener('touchmove', this.stopTouchMove);
            document.removeEventListener('scroll', this.stopScroll);
            this.touchScrollIsLocked = false;
        }
    };

    protected responseReaction(data: FilterResponseVacancies) {
        const { content, isLast, result } = data;
        this.isLast = !!isLast;

        if (!content) {
            this.nRoot.classList.remove(VacanciesForm.classes.loading);
            this.formResults.forEach((item) => item.setValue(result));
            this.onEmptyResponseReceive();

            if (isTouchDevice()) {
                this.unlockTouchMove();
            } else if (onlyScroll.isLocked) {
                onlyScroll.unlock();
            }

            this.scrollUp();
            return;
        }

        if (this.showMoreCounter > 1) {
            this.formList.insertAdjacentHTML('beforeend', content);
        } else {
            this.formResults.forEach((item) => item.setValue(result));
            this.formList.innerHTML = content;
        }
        this.vacanciesList?.update();

        this.nRoot.classList.remove(VacanciesForm.classes.loading);
        animateController?.init(this.formList);
        modalController.destroyModals();
        modalController.initModals();
        this.nRoot.classList.remove('loader-bottom');
        emit('filter:afterInsertingHtml');
        this.updateHeight();
        this.rootScrollTrigger?.refresh();

        if (isTouchDevice()) {
            this.unlockTouchMove();
        } else if (onlyScroll.isLocked) {
            onlyScroll.unlock();
        }

        if (this.showMoreCounter === 1) {
            this.scrollUp();
        }
    }

    scrollUp = () => {
        this.skipOnLeaveRootScrollTrigger = true;
        const scrollYPosition = this.pageHead.offsetHeight - 200;

        onlyScroll.scrollTo({ x: 0, y: scrollYPosition });
        window.removeEventListener('scroll', this.onScrollEnd);
        window.addEventListener('scroll', this.onScrollEnd);
        onlyScroll.isLocked = true;

        if (window.scrollY === scrollYPosition) {
            this.onScrollEnd();
        }

        setTimeout(() => {
            onlyScroll.scrollTo({ x: 0, y: scrollYPosition });
        }, 200);
    };

    protected collectFields() {
        super.collectFields();
        this.collectTagsData();
        barba.history.add(`${this.action.href}`, this.nRoot as Trigger);
        emit(VacanciesForm.events.urlUpdated, this.action.searchParams);
    }

    onListScroll = () => {
        if (!this.isLast && !this.isLoading()) {
            if (isTouchDevice()) {
                this.scrollY = window.scrollY;
                this.lockTouchMove();
            } else {
                onlyScroll.lock();
            }

            this.showMoreCounter++;
            this.setParamsOnScroll(this.showMoreCounter.toString());
            this.nRoot.classList.add('loader-bottom');

            this.onSubmit().then(() => {
                this.rootScrollTrigger?.refresh();
                const isDesktop = getDeviceType() === 'desktop';

                if (isDesktop) {
                    this.setFixed();
                    onlyScroll.removeEventListener('changeDirectionY', this.onChangeDirectionY);
                    onlyScroll.addEventListener('changeDirectionY', this.onChangeDirectionY, { once: true });
                }
            });
        }
    };

    protected async onSubmit(e?: Event): Promise<void> {
        if (e) {
            this.showMoreCounter = 1;
            this.setParamsOnScroll('1');
        }

        if (isTouchDevice()) {
            this.scrollY = window.scrollY;
            this.lockTouchMove();
        } else if (!onlyScroll.isLocked) {
            onlyScroll.lock();
        }

        await super.onSubmit(e);
        this.updateHeight();
        this.rootScrollTrigger?.refresh();
    }

    onSubmitClick = () => {
        const hasValue = this.searchInput?.value.replace(/\s+/g, '');
        if (hasValue) {
            metrika.sendFormSuccessGoal(this.form);
        }
    };

    updateHeight = () => {
        this.bottomElement.style.minHeight = `${
            this.filters.extraInner.scrollHeight + this.filters.mainBlock.offsetHeight + 200
        }px`;
    };

    onEmptyResponseReceive = () => {
        this.isLast = true;
        const stub = this.listStub?.content.cloneNode(true);
        stub && this.formList.replaceChildren(stub);
    };

    setParamsOnScroll = (value: string, name = 'show-more') => {
        value !== '1' ? this.action.searchParams.set(name, value) : this.action.searchParams.delete(name);
        barba.history.add(`${this.action.href}`, this.nRoot as Trigger);
    };

    redirectToPreselectedCity = (redirectId: string, event: Event): void => {
        event?.preventDefault();
        event?.stopPropagation();

        const currentUrl = new URL(window.location.href);
        const pathSegments = currentUrl.pathname.replace(/\/$/, '').split('/');
        const [currentRedirectId] = pathSegments.splice(-1, 1);

        if (`/${currentRedirectId}` !== redirectId) {
            window.location.href = `/vacancies${redirectId}`;
        }
    };

    isLoading = () => this.nRoot.classList.contains(VacanciesForm.classes.loading);

    destroy() {
        super.destroy();
        this.resizeSubscriber.unsubscribe();
        onlyScroll.removeEventListener('changeDirectionY', this.onChangeDirectionY);
        this.killRootScrollTrigger();
        this.killScrollTriggersBetween();
        this.filters?.destroy();
        this.vacanciesList?.destroy();
        window.removeEventListener('scroll', this.onScrollEnd);
        this.unlockTouchMove();
        header.nRoot.classList.remove(Header.classes.headerStatic);
        this.submitBtn?.removeEventListener('click', this.onSubmitClick);
        unlisten('form:checkBindElements', this.onCityFilterSelect, this.selectElem?.component);
        unlisten('animateController:animationEnd', this.onTitleAnimationEnd);
    }
}
