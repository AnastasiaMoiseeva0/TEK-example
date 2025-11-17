import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Container, Wrapper, Title, Text, Img, ImgWrapper } from './AboutSlider.styled';
import { PictureType } from '@/components/common/Picture/Picture';
import { gsap } from 'gsap';
import breakpoints from '@/style/breakpoints';
import { useMediaMatches } from '@/hooks/useMediaMatches';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

interface ArticlesProps {
    title: string;
    text: string[];
    img?: string;
    transitions: [number, number, number | 'auto'];
    triggerEnd?: string;
    className?: string;
}

interface AboutProps {
    alwaysShowImage: boolean;
    imgType?: 'large';
    articles?: ArticlesProps[];
    title?: string;
    text?: string[];
    img: string;
    fillerPicture?: PictureType;
    isWhiteBg?: boolean;
    direction?: 'rtl';
}

const AboutSlider: React.FC<AboutProps> = ({ articles, isWhiteBg, direction }) => {
    const refContainer = useRef<HTMLDivElement | null>(null);
    const imgContainerRef = useRef<HTMLDivElement | null>(null);
    const imgRef = useRef<HTMLDivElement | null>(null);
    const [imgHeight, setImageHeight] = useState<number>();
    const isTablet = useMediaMatches(breakpoints.lg - 1);

    useEffect(() => {
        const sections = refContainer.current?.querySelectorAll('.AboutSliderWrapper');
        const itextItems =
            sections &&
            Array.from(sections).reduce((acc: HTMLSpanElement[], section): HTMLSpanElement[] => {
                return [...acc, ...Array.from(section.querySelectorAll('span'))];
            }, []);

        if (!itextItems) {
            return;
        }

        let ctx = gsap.context(() => {
            itextItems.map((slide) =>
                gsap.fromTo(
                    slide,
                    { opacity: () => 0.01 },
                    {
                        opacity: () => 1,
                        scrollTrigger: {
                            trigger: slide,
                            start: () => '-50% 90%',
                            end: () => '120% 56%',
                            scrub: 0.2
                        }
                    }
                )
            );
        });

        return () => {
            ctx.revert();
        };
    }, []);

    useEffect(() => {
        ScrollTrigger.config({ ignoreMobileResize: true });
    }, []);

    useEffect(() => {
        const resizeObserver = new ResizeObserver(() => {
            setImageHeight(refContainer?.current?.offsetHeight);
        });
        if (refContainer.current) {
            resizeObserver.observe(refContainer.current);
        }
        return () => resizeObserver.disconnect();
    }, [refContainer]);

    useEffect(() => {
        let mm = gsap.matchMedia(refContainer.current!);

        mm.add(`(min-width: ${breakpoints.md}px)`, ({ selector }) => {
            const imgWrapper = selector && selector('.ImgWrapper');

            if (refContainer && articles && !!imgWrapper?.length) {
                const img = imgWrapper[0].querySelector('.AboutSliderImg');
                const wrapperImgRefHeight = imgWrapper[0].offsetHeight || 0;

                const imgRefHeight = img?.clientHeight || 0;

                const overflowHeight = imgRefHeight > wrapperImgRefHeight ? imgRefHeight - wrapperImgRefHeight : 0;

                if (imgWrapper.length === 2 && !imgWrapper[1].querySelector('.AboutSliderImg')) {
                    singleSlideForTwoContainers(imgWrapper[0], imgWrapper[1]);

                    return;
                } //в случае одного слайдера

                if (imgWrapper.length === 2 && overflowHeight > 0) {
                    overflowSlideForTwoContainers(imgWrapper[0], imgWrapper[1]);

                    return;
                } //в случае одной картинки и двух контейнеров

                multipleSlides(imgWrapper); //слайдер и картинка приблизительно равны по длине
            }
        });

        return () => {
            mm.revert();
        };
    }, [articles, imgContainerRef, imgRef, imgHeight]);

    const floatingImgWrapper = useCallback((imageWrapper: HTMLDivElement) => {
        //подъезжание картинки
        const img = imageWrapper.querySelector('.AboutSliderImg');
        const imgRefHeight = img?.clientHeight || 0;
        gsap.timeline({
            scrollTrigger: {
                trigger: imageWrapper,
                start: () => `-${0.9 * imgRefHeight}px 80%`,
                end: () => `-${0.3 * imgRefHeight}px 80%`,
                scrub: true
            }
        }).to(img, { yPercent: 30 }, 0); //от 0 к 30

        gsap.timeline({
            scrollTrigger: {
                trigger: imageWrapper,
                start: () => `-${0.3 * imgRefHeight}px 80%`,
                end: () => `${0.3 * imgRefHeight}px 80%`,
                scrub: true
            }
        }).to(img, { yPercent: 0 }, 0); //от 30 к 0, потому что иначе pin ломается и анимация начинается от 30% блока
    }, []);

    const singleSlideForTwoContainers = useCallback((imageWrapper: HTMLDivElement, nextImgWrapper: HTMLDivElement) => {
        const img = imageWrapper.querySelector('.AboutSliderImg');
        const windowHeight = window.innerHeight || 0;

        const imgRefHeight = img?.clientHeight || 0;
        const halfHeight = (windowHeight - imgRefHeight) / 2;
        const documentHeight = imageWrapper.getBoundingClientRect().y;

        const nextImg = nextImgWrapper?.querySelector('.AboutSliderImg');
        if (documentHeight - 0.6 * imgRefHeight > windowHeight) {
            floatingImgWrapper(imageWrapper);
        }

        if (nextImgWrapper && !nextImg) {
            // Если следующим блоком идет блок без картинки, то мы
            const imgBottomHeight = nextImgWrapper?.getBoundingClientRect().bottom;
            const imgTopHeight = imageWrapper.getBoundingClientRect().top;
            const totalHeight = imgBottomHeight - imgTopHeight - imgRefHeight;

            // И текущая картинка становится "стики" до уровня где должна была бы вторая картинка
            gsap.timeline({
                scrollTrigger: {
                    trigger: imageWrapper,
                    start: () => `-${halfHeight}px top`,
                    end: () => `${totalHeight - halfHeight}px top`, // чтобы картинка была стики посередине экрана
                    scrub: true,
                    pin: img,
                    invalidateOnRefresh: true
                },
                defaults: {
                    ease: 'none'
                }
            });
        }
    }, []);

    const overflowSlideForTwoContainers = useCallback((imageWrapper: HTMLDivElement, nextImgWrapper: HTMLDivElement) => {
        const img = imageWrapper.querySelector('.AboutSliderImg');
        const nextImg = nextImgWrapper?.querySelector('.AboutSliderImg');
        const wrapperImgRefHeight = nextImgWrapper.offsetHeight || 0;
        const imgRefHeight = img?.clientHeight || 0;
        const nextImgRefHeight = nextImg?.clientHeight || 0;

        const afterTransitions = Math.abs(wrapperImgRefHeight - imgRefHeight);

        // если предыдущая картинка больше текста, то она наложится на текущую
        // нужно ее анимировать так, чтобы она уезжала вверх больше чем обычно
        gsap.timeline({
            scrollTrigger: {
                trigger: imageWrapper,
                start: () => `-${0.6 * imgRefHeight}px 80%`,
                end: () => `${0.5 * imgRefHeight}px 80%`,
                scrub: true
            }
        }).fromTo(img, { yPercent: 30 }, { yPercent: 0 }, 0); //от 30 до 0

        gsap.timeline({
            scrollTrigger: {
                trigger: imageWrapper,
                start: () => `${0.8 * imgRefHeight}px 80%`,
                end: () => `${1.4 * imgRefHeight}px 80%`,
                scrub: true
            }
        }).fromTo(img, { yPercent: 0 }, { yPercent: -50 }); //уехали от 0 до -50

        gsap.timeline({
            scrollTrigger: {
                trigger: nextImgWrapper,
                start: () => `-${0.6 * nextImgRefHeight}px 80%`,
                end: () => `${0 * nextImgRefHeight}px 80%`,
                scrub: true
            }
        }).to(nextImg, { yPercent: 70 }, 0); //вторая картинка подъезжает от 0 к 70 своего текстового блока (чтобы не наслаиваться на 2)

        gsap.timeline({
            scrollTrigger: {
                trigger: imageWrapper,
                start: () => `${0.8 * imgRefHeight}px 80%`,
                end: () => `${1.4 * imgRefHeight}px 80%`,
                scrub: true
            }
        }).to(nextImg, { yPercent: 0 }); //от 70 к 0

        // имитируем стики поведение так, чтобы картинка находилась посередине экрана
        gsap.timeline({
            scrollTrigger: {
                trigger: nextImgWrapper,
                start: () => `-${60}px top`,
                end: () => `${afterTransitions - 60}px top`,
                scrub: 0.8,
                pin: nextImg,
                pinSpacing: false,
                invalidateOnRefresh: true
            },
            defaults: {
                ease: 'none'
            }
        });
    }, []);

    const multipleSlides = useCallback(
        (imageWrappers: HTMLDivElement[]) => {
            imageWrappers.forEach((imageWrapper: HTMLDivElement, index: number) => {
                const img = imageWrapper.querySelector('.AboutSliderImg');
                const windowHeight = window.innerHeight || 0;

                const wrapperImgRefHeight = imageWrapper.offsetHeight || 0;
                const imgRefHeight = img?.clientHeight || 0;
                const afterTransitions = Math.abs(wrapperImgRefHeight - imgRefHeight);
                const half = (windowHeight - imgRefHeight) / 2;
                const documentHeight = imageWrapper.getBoundingClientRect().y;

                if (documentHeight - 0.6 * imgRefHeight > windowHeight && (!isTablet || index === 0)) {
                    floatingImgWrapper(imageWrapper);
                }

                // имитируем стики поведение так, чтобы картинка находилась посередине экрана
                gsap.timeline({
                    scrollTrigger: {
                        trigger: imageWrapper,
                        start: () => `-${half}px top`,
                        end: () => `${afterTransitions - half}px top`,
                        scrub: true,
                        pin: img,
                        pinSpacing: false,
                        invalidateOnRefresh: true
                    },
                    defaults: {
                        ease: 'none'
                    }
                });
            });
        },
        [isTablet]
    );

    return (
        <Container id="about" data-contrast={isWhiteBg ? '' : null} ref={refContainer} isWhiteBg={isWhiteBg} direction={direction}>
            {articles &&
                articles.map(({ img, title, text }, index) => (
                    <React.Fragment key={index}>
                        <ImgWrapper ref={imgContainerRef} key={img} className={'ImgWrapper'} direction={direction}>
                            {img && <Img ref={imgRef} src={img} layout={'fill'} objectFit={'cover'} className={'AboutSliderImg'} />}
                        </ImgWrapper>
                        <Wrapper className="AboutSliderWrapper" direction={direction}>
                            <Title dangerouslySetInnerHTML={{ __html: title }} />
                            <Text>
                                {text.map((item, i) => (
                                    <p key={i}>
                                        {item.split(' ').map((item, i) => (
                                            <span key={i} dangerouslySetInnerHTML={{ __html: item + ' ' }}></span>
                                        ))}
                                    </p>
                                ))}
                            </Text>
                        </Wrapper>
                    </React.Fragment>
                ))}
        </Container>
    );
};

export default AboutSlider;
