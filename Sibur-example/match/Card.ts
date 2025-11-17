import { resize } from '@/js/helpers/helpers';
import { Subscription } from 'rxjs';
import { isTouchDevice } from '@/helpers/helpers';

interface CardOptions {
    element: HTMLElement;
    onDismiss?: (direction: 1 | -1) => void;
    onLike?: () => void;
    onDislike?: () => void;
}

export class Card {
    private onDismiss?: (direction: 1 | -1) => void;
    private onLike?: () => void;
    private onDislike?: () => void;
    private SWIPE_THRESHOLD = 30; // Минимальное смещение для активации свайпа
    private startPoint: { x: number; y: number } | null = null;
    private offsetX: number;
    private offsetY: number;
    private element: HTMLElement;
    private resizeSubscription: Subscription;
    currentTransition: string;
    stopVerticalScroll: boolean;
    stopHorizontalScroll: boolean;

    constructor({ element, onDismiss, onLike, onDislike }: CardOptions) {
        this.element = element;
        this.onDismiss = onDismiss;
        this.onLike = onLike;
        this.onDislike = onDislike;
        this.currentTransition = getComputedStyle(this.element).transition;

        this.resizeSubscription = resize(() => this.init());

        this.init();
    }

    public move = (direction: 1 | -1) => {
        const initialCoordinate = window.innerWidth / 2;
        this.startPoint = { x: initialCoordinate, y: 0 };
        const array = new Array(Math.round(initialCoordinate / 5)).fill(undefined);

        array.forEach((_, i) => {
            if (this.startPoint) {
                this.handleMove(direction === 1 ? initialCoordinate + i * 5 : initialCoordinate - i * 5);
            }
        });
    };

    public dismiss = (direction: 1 | -1) => {
        this.startPoint = null;
        this.removeEventListners();
        this.resizeSubscription.unsubscribe();
        this.element.style.transition = `${this.currentTransition}, transform 0.75s`;
        this.element.style.transform = `translate(${direction * 1.5 * window.innerWidth}px, 0px) rotate(${
            45 * direction
        }deg)`;
        this.element.classList.add('dismissing');
        setTimeout(() => {
            this.element.remove();
        }, 500);
        if (typeof this.onLike === 'function' && direction === 1) {
            this.onLike();
        }
        if (typeof this.onDislike === 'function' && direction === -1) {
            this.onDislike();
        }
        if (typeof this.onDismiss === 'function') {
            this.onDismiss(direction);
        }
    };

    private init = () => {
        this.removeEventListners();

        if (isTouchDevice()) {
            this.listenToTouchEvents();
        } else {
            this.listenToMouseEvents();
        }
    };

    private listenToTouchEvents = () => {
        this.element.addEventListener('touchstart', this.elementHandleTouchMove);
        document.addEventListener('touchend', this.handleTouchEnd);
        document.addEventListener('cancel', this.handleTouchEnd);
    };

    private listenToMouseEvents = () => {
        this.element.addEventListener('mousedown', this.elementHandleMouseMove);
        document.addEventListener('mouseup', this.handleMoveUp);
        // prevent card from being dragged
        this.element.addEventListener('dragstart', this.mouseTouchPreventDefault);
    };

    private handleMove = (x: number, y = 0) => {
        this.offsetX = x - this.startPoint!.x;
        this.offsetY = y - this.startPoint!.y || 0;
        const rotate = this.offsetX * 0.05;
        const direction = this.offsetX > 0 ? 1 : -1;

        const swipeRatio = Math.abs(this.offsetY / this.offsetX);

        if (swipeRatio > 1) {
            this.stopHorizontalScroll = true;
            return;
        } else {
            this.stopVerticalScroll = true;
        }

        // Проверяем, превышен ли порог для активации свайпа
        if (Math.abs(this.offsetX) < this.SWIPE_THRESHOLD) {
            this.element.style.transform = `translate(${this.offsetX}px, 0px) rotate(${rotate}deg)`;
            return;
        }

        // Если порог превышен, выполняем dismiss
        if (Math.abs(this.offsetX) > this.element.clientWidth * 0.1) {
            this.dismiss(direction);
        }
    };

    // mouse event handlers
    private handleMouseMove = (e: MouseEvent) => {
        e.preventDefault();
        if (!this.startPoint) return;
        const { clientX } = e;

        this.handleMove(clientX);
    };

    private handleMoveUp = () => {
        this.startPoint = null;
        document.removeEventListener('mousemove', this.handleMouseMove);
        this.element.style.transform = '';
    };

    // touch event handlers
    private handleTouchMove = (e: TouchEvent) => {
        if (!this.startPoint) return;

        const touch = e.changedTouches[0];
        if (!touch) return;

        const { clientX, clientY } = touch;
        const deltaX = clientX - this.startPoint.x;
        const deltaY = clientY - this.startPoint.y;
        const swipeRatio = Math.abs(deltaY / deltaX);

        if (swipeRatio < 0.5) {
            // Преобладает горизонтальный свайп → блокируем вертикальный скролл
            this.stopVerticalScroll = true;
            this.stopHorizontalScroll = false;
            e.preventDefault();
        } else if (swipeRatio > 2) {
            // Преобладает вертикальный скролл → блокируем свайп
            this.stopHorizontalScroll = true;
            this.stopVerticalScroll = false;
        }

        this.handleMove(clientX, clientY);
    };

    private handleTouchEnd = () => {
        this.startPoint = null;
        setTimeout(() => {
            this.stopVerticalScroll = false;
            this.stopHorizontalScroll = false;
        }, 100);
        // задержка чтобы не сбрасывать stopVerticalScroll мгновенно,
        // из-за чего скролл может срабатывать сразу после свайпа
        document.removeEventListener('touchmove', this.handleTouchMove);
        this.element.style.transform = '';
    };

    private elementHandleTouchMove = (e: TouchEvent) => {
        const touch = e.changedTouches[0];
        if (!touch) return;
        const { clientX, clientY } = touch;
        this.startPoint = { x: clientX, y: clientY };

        document.addEventListener('touchmove', this.handleTouchMove, { passive: false });
        this.element.style.transition = `${this.currentTransition}, transform 0s`;
    };

    private mouseTouchPreventDefault = (e: MouseEvent) => {
        e.preventDefault();
    };

    private elementHandleMouseMove = (e: MouseEvent) => {
        const { clientX } = e;
        this.startPoint = { x: clientX, y: 0 };
        document.addEventListener('mousemove', this.handleMouseMove);
        this.element.style.transition = `${this.currentTransition}, transform 0s`;
    };

    public removeEventListners() {
        document.removeEventListener('mouseup', this.handleMoveUp);
        document.removeEventListener('mousemove', this.handleMouseMove);
        document.removeEventListener('touchend', this.handleTouchEnd);
        document.removeEventListener('touchmove', this.handleTouchMove);

        this.element.removeEventListener('mousedown', this.elementHandleMouseMove);
        this.element.removeEventListener('dragstart', this.mouseTouchPreventDefault);
        this.element.removeEventListener('touchstart', this.elementHandleTouchMove);
    }
}
