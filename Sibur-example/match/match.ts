import Component, { ComponentProps } from '@/base/component';
import type Swiper from 'swiper';
import { Card } from './Card';
import Modal from '@/components/common/modal/modal';
import { modalController } from '@/js/common';
import { isMobile, isSafari } from '@/js/helpers/helpers';

type MatchOptions = {
    /**/
};

const DEFAULT_FORM = 'modal-application-form';
const TELEGRAM_URL = 'https://t.me/siburofficial';

export default class Match extends Component<HTMLElement, MatchOptions> {
    swiper: Swiper;

    currentSlide: number;
    cards: Card[];
    modal: Modal;
    vacancies: HTMLElement;

    element: ComponentProps<HTMLElement>;
    likeButton: HTMLButtonElement;
    subscribe: HTMLButtonElement;
    subscribeTelegram: HTMLButtonElement;
    allLikesButtons: NodeListOf<HTMLButtonElement>;
    dislikeButton: HTMLButtonElement;
    slides: NodeListOf<HTMLElement>;

    constructor(element: ComponentProps<HTMLElement>) {
        super(element);

        this.element = element;
        this.likeButton = element.component.querySelector<HTMLButtonElement>('[data-button-id="matchBtn"]')!;
        this.subscribe = element.component.querySelector<HTMLButtonElement>('[data-button-id="subscribe"]')!;
        this.subscribeTelegram = element.component.querySelector<HTMLButtonElement>(
            '[data-button-id="subscribeTelegram"]'
        )!;
        this.allLikesButtons = element.component.querySelectorAll<HTMLButtonElement>('.match__button_like')!;
        this.dislikeButton = element.component.querySelector<HTMLButtonElement>('#dislike')!;

        this.initSwiper();
    }

    initSwiper() {
        this.likeButton.removeEventListener('click', this.nextSlide);
        this.subscribe.removeEventListener('click', this.nextSlide);
        this.subscribeTelegram.removeEventListener('click', this.nextSlide);
        this.dislikeButton.removeEventListener('click', this.previousSlide);

        this.slides = this.element.component.querySelectorAll<HTMLElement>('.swiper-slide');

        this.currentSlide = this.slides.length - 1;

        this.cards = [];

        this.cards = Array.from(this.slides).map((slide) => {
            return new Card({
                element: slide,
                onDismiss: () => {
                    this.currentSlide--;
                    this.updateSlidesAmount();

                    if (this.slides[this.currentSlide]) {
                        this.changeButtons();
                    }
                },
                onLike: () => {
                    const currentSlide = this.slides[this.currentSlide];

                    if (!currentSlide) {
                        return;
                    }

                    if (['matchBtn', 'subscribe'].includes(currentSlide.id)) {
                        const formId = currentSlide.dataset.formId;
                        if (formId) this.openModal(formId);
                    } else if (['subscribeTelegram'].includes(currentSlide.id)) {
                        if (isMobile()) {
                            const telegramLink = document.createElement('a');
                            const currentUrl = window.location.href;
                            history.pushState(null, '', currentUrl);
                            telegramLink.href = TELEGRAM_URL;
                            document.body.appendChild(telegramLink);
                            telegramLink.click();
                            setTimeout(() => {
                                document.body.removeChild(telegramLink);
                            }, 100);
                        } else {
                            window.open(TELEGRAM_URL, isSafari() ? '_self' : '_blank');
                        }
                    }
                },
                onDislike: () => {
                    const isLastSlide = this.currentSlide === 0;

                    if (isLastSlide) {
                        this.openModal(DEFAULT_FORM);
                    }
                },
            });
        });

        this.likeButton.addEventListener('click', this.nextSlide);
        this.subscribe.addEventListener('click', this.nextSlide);
        this.subscribeTelegram.addEventListener('click', this.nextSlide);
        this.dislikeButton.addEventListener('click', this.previousSlide);

        this.changeButtons();
    }

    private openModal(formId: string) {
        const modal = modalController.modalIntances.find((modal) => modal.id === formId);

        modal?.open();
    }

    private updateSlidesAmount() {
        const isLastSlide = this.currentSlide === 0;
        const hasSlides = this.currentSlide >= 0;

        if (!hasSlides) {
            setTimeout(() => {
                this.initSwiper();
            }, 500);
        }
        if (isLastSlide) {
            const container = document.querySelector('#match-stub');

            if (container) {
                Array.from(this.slides)
                    .reverse()
                    .forEach((slide: any, index) => {
                        const slideElement = document.createElement('div');
                        slideElement.id = slide.id;
                        slideElement.className = 'match-card match__vacancy swiper-slide';
                        slideElement.innerHTML = slide.innerHTML;

                        if (index > 0) {
                            slideElement.setAttribute('data-form-id', `${DEFAULT_FORM}-${index + 1}`);
                        }

                        container.prepend(slideElement);
                    });
            }
        }
    }

    private nextSlide = () => {
        const slide = this.cards[this.currentSlide];
        if (slide) {
            slide.move(1);
        }
    };

    private previousSlide = () => {
        const slide = this.cards[this.currentSlide];
        if (slide) {
            slide.move(-1);
        }
    };

    private changeButtons = () => {
        this.allLikesButtons.forEach((button) => {
            button.style.display = this.slides[this.currentSlide].id === button.id ? 'inherit' : 'none';
        });
    };

    public destroy(): void {
        this.likeButton.removeEventListener('click', this.nextSlide);
        this.subscribe.removeEventListener('click', this.nextSlide);
        this.subscribeTelegram.removeEventListener('click', this.nextSlide);
        this.dislikeButton.removeEventListener('click', this.previousSlide);
        this.cards.forEach((card) => card.removeEventListners());
    }
}
