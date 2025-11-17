import React, { useEffect, useRef } from 'react';
import { Container, Text, Title } from './AdvantagesWithNav.styled';
import { SwiperSlide } from 'swiper/react';
import Slider1 from '@/components/blocks/Slider1/Slider1';
import { CircleBtnStyledProps } from '@/components/ui/CircleBtn/CircleBtn.styled';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/rootReducer';
import { gsap } from 'gsap';
import breakpoints from '@/style/breakpoints';
import Slide1 from '@/components/blocks/Slide1/Slide1';
import { Colors } from '@/style/colors';
import { SliderNavBtnOptionsVariable } from '@/style/variables';

interface AdvantagesWithNavProps {
    title: string;
    text: string;
    slides: {
        text: string;
        img: string;
    }[];
    textColor?: Colors;
    textWithoutBorder?: boolean;
    withBlueNavButton?: boolean;
    btn?: {
        text?: string;
        href?: string;
    };
    isBlueFavoritesButton?: boolean;
}

const sliderNavOptions = {
    prevBtn: {
        gradientName: 'grBtnBlueRevert',
        hoverBg: 'secondary'
    } as CircleBtnStyledProps,
    nextBtn: {
        gradientName: 'grBtnBlueRevert',
        hoverBg: 'secondary'
    } as CircleBtnStyledProps
};

const AdvantagesWithNav: React.FC<AdvantagesWithNavProps> = ({
    title,
    text,
    slides,
    textColor,
    textWithoutBorder,
    withBlueNavButton,
    btn,
    isBlueFavoritesButton
}) => {
    const { isEndedPreloader } = useSelector(({ pageTransition }: RootState) => pageTransition);
    const { resize } = useSelector(({ layoutOptions }: RootState) => layoutOptions);
    const containerRef = useRef<HTMLDivElement>(null);
    const tl1 = useRef<gsap.core.Timeline>();
    const tl2 = useRef<gsap.core.Timeline>();
    const tl3 = useRef<gsap.core.Timeline>();

    useEffect(() => {
        let mm = gsap.matchMedia(containerRef);

        mm.add(`(min-width: ${breakpoints.lg}px)`, ({ selector }) => {
            const header = selector && selector('.slider-header');
            const headerBtn = selector && selector('.slider-header-btn');
            const slides = selector && selector('.slide');

            tl1.current = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    scrub: 0.3,
                    start: () => 'top 80%',
                    end: () => 'center center'
                }
            });
            if (!!header.length) tl1.current.fromTo([...header, ...headerBtn], { x: 150 }, { x: 0, ease: 'none' }, 0);
            if (!!slides.length) tl1.current.fromTo(slides, { x: (i) => (i === 0 ? 150 : 150 * (i + 1)) }, { x: 0, ease: 'none' }, 0);

            tl2.current = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    scrub: true,
                    start: () => '65% center',
                    end: () => 'bottom top'
                }
            });
            if (!!header.length) tl2.current.to(header, { yPercent: -100, ease: 'none' });

            tl3.current = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    scrub: true,
                    start: () => '65% center',
                    end: () => 'bottom top'
                }
            });
            if (!!headerBtn.length) tl3.current.to(headerBtn, { yPercent: -400, ease: 'none' });
        });

        return () => {
            mm.revert();
        };
    }, [isEndedPreloader, resize]);

    if (!slides) return null;

    return (
        <Container id="infrastructure" data-contrast={isBlueFavoritesButton ? '' : null} ref={containerRef}>
            <Slider1
                navOptions={withBlueNavButton ? sliderNavOptions : SliderNavBtnOptionsVariable.whiteGradient}
                btn={btn}
                headerChildren={
                    <>
                        <Title textColor={textColor} dangerouslySetInnerHTML={{ __html: title }} />
                        <Text textColor={textColor} dangerouslySetInnerHTML={{ __html: text }} />
                    </>
                }>
                {slides.length &&
                    slides.map((slide, i) => (
                        <SwiperSlide key={i}>
                            <Slide1
                                {...slide}
                                textColor={textColor}
                                textWithoutBorder={textWithoutBorder}
                                data-swiper-parallax-y="100"
                                className="slide will-change__transform"
                            />
                        </SwiperSlide>
                    ))}
            </Slider1>
        </Container>
    );
};

export default AdvantagesWithNav;
