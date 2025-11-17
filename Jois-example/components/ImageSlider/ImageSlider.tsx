import React, { useEffect, useRef, useState } from 'react';
import { ArrowContainer, Container, Filler, Nav, SlideImageCount, Text } from './ImageSlider.styled';
import SwiperCore, { SwiperOptions } from 'swiper';
import SlideImage, { SlideImageProps } from '@/components/blocks/SlideImage/SlideImage';
import { SwiperSlide, Swiper } from 'swiper/react';

import { useSelector } from 'react-redux';
import { RootState } from '@/redux/rootReducer';
import { gsap } from 'gsap';
import breakpoints from '@/style/breakpoints';
import { SliderNavBtnOptionsVariable } from '@/style/variables';
import useIsMobile from '@/hooks/useIsMobile';
import { PictureType } from '@/components/common/Picture/Picture';
import { Colors } from '@/style/colors';

interface ImageSliderProps {
    slides: (SlideImageProps & { description?: string })[];
    description?: string;
    fillerPicture?: PictureType;
    backgroundColor?: Colors;
}

const swiperBreakpoints: SwiperOptions = {
    breakpoints: {
        320: {
            centeredSlides: false,
            spaceBetween: 20
        },
        1171: {
            centeredSlides: true,
            spaceBetween: 20
        },

        1920: {
            centeredSlides: true,
            spaceBetween: 30
        }
    }
};

const ImageSlider: React.FC<ImageSliderProps> = ({ slides, fillerPicture, backgroundColor }) => {
    const { isEndedPreloader } = useSelector(({ pageTransition }: RootState) => pageTransition);
    const containerRef = useRef<HTMLDivElement>(null);
    const counterRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const [swiper, setSwiper] = useState<SwiperCore>();
    const [positionSlider, setPositionSlider] = useState<'beginning' | 'end' | ''>('beginning');
    const [currentSlide, setCurrentSlide] = useState(1);
    const isMobile = useIsMobile();

    useEffect(() => {
        const container = containerRef.current;
        const counter = counterRef.current;
        const text = textRef.current;

        if (!container || !counter || !text) return;

        let mm = gsap.matchMedia();

        mm.add(`(min-width: ${breakpoints.lg}px)`, () => {
            gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    scrub: true,
                    start: () => 'top bottom',
                    end: () => 'bottom top'
                }
            }).fromTo(
                [counter, text],
                {
                    y: 100
                },
                { y: -100, ease: 'none' },
                0
            );
        });

        return () => {
            mm.revert();
        };
    }, [containerRef, counterRef, textRef, isEndedPreloader]);

    return (
        <Container id="apartments" ref={containerRef} backgroundColor={backgroundColor}>
            <Swiper
                onSwiper={setSwiper}
                onSlideChange={(swiper) => {
                    swiper.isBeginning ? setPositionSlider('beginning') : swiper.isEnd ? setPositionSlider('end') : setPositionSlider('');
                    setCurrentSlide(swiper.realIndex + 1);
                }}
                slidesPerView={'auto'}
                speed={800}
                preventInteractionOnTransition={true}
                keyboard={true}
                grabCursor={true}
                loop={true}
                {...swiperBreakpoints}>
                {slides?.map((item, index) => (
                    <SwiperSlide key={index}>
                        <SlideImage {...item} />
                        {fillerPicture && <Filler {...fillerPicture} />}
                    </SwiperSlide>
                ))}
                <ArrowContainer>
                    <SlideImageCount ref={counterRef}>
                        <span>{currentSlide < 10 ? `0${currentSlide}` : `${currentSlide}`}</span> /
                        {swiper?.slides.length && (
                            <span>{swiper?.slides.length < 10 ? `0${swiper?.slides.length}` : `${swiper?.slides.length}`}</span>
                        )}
                    </SlideImageCount>
                    <Text ref={textRef}>{slides[swiper?.realIndex || 0].description || ''}</Text>
                    {!isMobile && <Nav swiper={swiper} position={positionSlider} className="SliderNav" {...SliderNavBtnOptionsVariable.whiteGradient} />}
                </ArrowContainer>
            </Swiper>
        </Container>
    );
};

export default ImageSlider;
