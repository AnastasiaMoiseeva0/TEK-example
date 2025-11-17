import Component, { ComponentProps } from '@/base/component';
import { destroyGsapTimeline, resize } from '@/js/helpers/helpers';
import { Subscription } from 'rxjs';
import gsap from 'gsap';

type ByAgeOptions = Record<string, any>;

export default class ByAge extends Component<HTMLElement, ByAgeOptions> {
    adultMask: HTMLElement;
    teensMask: HTMLElement;
    kidsMask: HTMLElement;

    resizeSubscription: Subscription;

    currentIndex: number = -1;
    panels: HTMLElement[];
    animating: boolean;
    scrollEnabled: boolean = false;
    mobileAnimation?: gsap.core.Timeline;
    timelines: gsap.core.Timeline[] = [];
    expandAnimation!: gsap.core.Timeline;
    isDesktop?: boolean;

    constructor(element: ComponentProps<HTMLElement>) {
        super(element);

        this.adultMask = this.getElement('info_adult')!;
        this.teensMask = this.getElement('info_teens')!;
        this.kidsMask = this.getElement('info_kids')!;

        this.panels = [this.kidsMask, this.teensMask, this.adultMask];

        this.animating = false;

        this.resizeSubscription = resize(
            {
                desktop: this.initDesktop,
                mobile: this.initMobile,
            },
            {
                initial: true,
            },
        );
    }

    private initDesktop = () => {
        if (this.isDesktop === undefined || !this.isDesktop) {
            this.createAnimation();
            this.expandAnimation = gsap.timeline({
                scrollTrigger: {
                    trigger: this.root,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: true,
                    pin: true,
                    pinSpacing: false,
                },
            });
            this.expandAnimation.add(this.getTimeline(this.teensMask));
            this.expandAnimation.add(this.getTimeline(this.adultMask));
        }
        this.isDesktop = true;
    };

    private getTimeline(mask: HTMLElement) {
        const animation = gsap.timeline({
            onComplete: () => {
                this.animating = false;
            },
        });

        const opacityElements: HTMLElement[] = Array.from(mask.querySelectorAll('[data-add-opacity]'));
        const opacityAnimation = this.getOpacityTimeline(opacityElements);

        const isLastPanel = this.adultMask === mask;

        const drawTriangle = gsap
            .timeline()
            .fromTo(
                mask,
                {
                    clipPath: 'polygon(50% 0%, 50% 100%, 50% 100%, 50% 0%)',
                },
                {
                    clipPath: 'polygon(60% 0%, 50% 100%, 50% 100%, 40% 0%)',
                    ease: 'none',
                },
            )
            .duration(0.9);

        animation.add(drawTriangle);

        const makePolygonFromTriangle = gsap
            .timeline()
            .to(mask, {
                clipPath: 'polygon(80% 0%, 64% 100%, 36% 100%, 20% 0%)',
                ease: 'none',
            })
            .duration(1);

        animation.add(makePolygonFromTriangle);

        const stretch = gsap
            .timeline()
            .to(mask, {
                clipPath: 'polygon(140% 0%, 100% 100%, 0% 100%, -40% 0%)',
                ease: 'none',
            })
            .duration(1.1);

        animation.add(stretch);

        animation.add(opacityAnimation.duration(1), 1);

        return animation.duration(5);
    }

    private getOpacityTimeline = (elements: HTMLElement[]) => {
        const animation = gsap.timeline().fromTo(
            elements,
            {
                opacity: () => 0.01,
            },
            {
                opacity: () => 1,
            },
        );
        return animation;
    };

    private clearStyles = (): void => {
        gsap.set([this.root, this.teensMask, this.kidsMask, this.adultMask], {
            clearProps: 'all',
        });
    };

    private initMobile = () => {
        destroyGsapTimeline(this.expandAnimation);
        this.timelines.forEach((t) => destroyGsapTimeline(t));
        this.clearStyles();
        this.isDesktop = false;
    };

    private createAnimation = () => {
        this.timelines.push(
            gsap.timeline({
                scrollTrigger: {
                    trigger: this.root,
                    start: '-5% bottom',
                    end: '+=1',
                    onEnter: () => {
                        gsap.set(this.kidsMask, {});
                        gsap.set('[data-add-opacity]', {
                            opacity: 0,
                        });
                    },
                },
            }),
        );

        this.timelines.push(
            gsap
                .timeline({
                    scrollTrigger: {
                        trigger: this.kidsMask,
                        start: '0% bottom',
                        end: '99.9% bottom',
                        scrub: 1,
                        onEnter: () => {
                            this.animating = true;
                        },
                        onLeave: () => {
                            setTimeout(() => {
                                this.animating = false;
                            }, 1000);
                        },
                    },
                })
                .fromTo(
                    this.kidsMask,
                    {
                        clipPath: 'inset(3.5% 33% 3.5% round 360px)',
                    },
                    {
                        clipPath: 'inset(3.5% 25% 0% round 240px)',
                        ease: 'none',
                        duration: 0.8,
                    },
                )
                .to(this.kidsMask, {
                    duration: 0.15,
                    clipPath: 'inset(2% 5% 0% round 80px)',
                    ease: 'none',
                })
                .to(this.kidsMask, {
                    duration: 0.05,
                    clipPath: 'inset(0% 0% 0% round 0px)',
                }),
        );

        this.timelines.push(
            gsap
                .timeline({
                    scrollTrigger: {
                        trigger: this.kidsMask,
                        start: '80% bottom',
                        end: 'bottom bottom',
                        scrub: 1,
                    },
                })
                .fromTo(
                    this.kidsMask.querySelectorAll('[data-add-opacity]'),
                    {
                        y: -20,
                        opacity: 0,
                        ease: 'power1.out',
                    },
                    {
                        y: 0,
                        opacity: 1,
                        ease: 'power1.out',
                    },
                ),
        );
    };

    destroy() {
        this.resizeSubscription.unsubscribe();
        // destroyGsapTimeline(this.mobileAnimation);
        this.timelines.forEach((t) => destroyGsapTimeline(t));
    }
}
