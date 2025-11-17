import { scroll } from './../../../app/js/scroll';
import Component, { ComponentProps } from '@/base/component';
import { filter, fromEvent, map, Subscription, throttleTime } from 'rxjs';
import { resize } from '@/helpers/helpers';

export default class Header extends Component<HTMLElement> {
    nav: HTMLElement | null;
    iconWrapper: NodeListOf<HTMLAnchorElement>;
    resize: Subscription;
    direction!: Subscription;

    constructor(element: ComponentProps) {
        super(element);

        this.nav = this.getElement('nav') || null;
        this.iconWrapper = this.root.querySelectorAll('.header__icon-wrapper');

        this.resize = resize({
            mobile: this.onMobile,
            desktop: this.onDesktop,
        });

        this.updateHeaderIconVisibility();
    }

    appear() {
        this.root.classList.add('_show');
    }

    initLinks = () => {
        const isHomePage = window.location.pathname === '/' || window.location.pathname === '/index.html';

        this.iconWrapper.forEach((link) => {
            if (isHomePage) {
                link.removeAttribute('href');
                link.style.userSelect = 'none';
                link.style.pointerEvents = 'none';
            } else {
                link.setAttribute('href', '/'); // Восстанавливаем ссылку на главной странице
                link.style.userSelect = 'auto';
                link.style.pointerEvents = 'auto';
            }
        });
    };

    init = () => {
        this.initLinks();

        this.updateHeaderIconVisibility();
    };

    updateHeaderIconVisibility() {
        if (this.direction) {
            this.direction.unsubscribe();
        }

        this.root?.classList.remove('header__hidden');

        this.direction = fromEvent(scroll, 'scroll')
            .pipe(
                throttleTime(60),
                filter(() => window.scrollY > 0 && window.scrollY < document.body.clientHeight - window.screen.height),
                map(() => scroll.direction.y === 1),
            )
            .subscribe((direction) => {
                if (direction) {
                    this.root?.classList.add('header__hidden');
                } else {
                    this.root?.classList.remove('header__hidden');
                }
            });
    }

    onDesktop = () => {
        if (this.iconWrapper) {
            this.iconWrapper.forEach((element) => {
                element.classList.remove('hidden');
            });
        }
    };

    onMobile = () => {
        if (this.iconWrapper) {
            this.iconWrapper.forEach((element) => {
                element.classList.add('hidden');
            });
        }
    };

    destroy() {
        this.resize.unsubscribe();
        this.direction.unsubscribe();
    }
}
