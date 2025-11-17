import React, { useEffect, useRef } from 'react';
import { Container, Bg, Content, Title, List, Item, Icon, Duration, Object, Btn } from './Map.styled';
import { PictureType } from '@/components/common/Picture/Picture';
import { GetIcon, TIcon } from '@/icons/GetIcon';
import { useMediaMatches } from '@/hooks/useMediaMatches';
import breakpoints from '@/style/breakpoints';
import { gsap } from 'gsap';

export interface MapProps {
    className?: string;
    title: string;
    background: PictureType;
    mainList?: {
        icon: TIcon;
        object: string;
        duration: string | number;
    }[];
    secondaryList?: {
        icon: TIcon;
        object: string;
        duration: string | number;
    }[];
    btn?: {
        text?: string;
        href?: string;
    };
}

const Map: React.FC<MapProps> = ({ title, background, mainList, secondaryList, btn }) => {
    const isTablet = useMediaMatches(breakpoints.lg - 1, false);
    const refContainer = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!refContainer.current) return;
        const container = refContainer.current!;

        let mm = gsap.matchMedia(container);

        mm.add(`(min-width: ${breakpoints.lg}px)`, ({ selector }) => {
            //блоки карты
            const mapBg = selector && selector('.Map__bg');
            const mapContentItems = selector && selector('.Map__content-item');

            // анимация карты
            if (mapBg && mapContentItems) {
                gsap.timeline({
                    scrollTrigger: {
                        trigger: container,
                        start: () => '10% 90%',
                        end: () => '90% 100%',
                        scrub: 0.4
                    }
                }).fromTo([mapBg, ...mapContentItems], { y: () => 100, opacity: 0 }, { y: () => 0, opacity: 1, stagger: 0.1 }, 0);
            }
        });
    }, [isTablet]);

    return (
        <Container className={'Map'} ref={refContainer}>
            <Bg {...background} className={'Map__bg'} />
            {btn && <Btn {...btn} gradientBorderName="grBtnWhite" />}
            <Content>
                <Title dangerouslySetInnerHTML={{ __html: title }} className={'Map__content-item'} />
                {mainList && (
                    <List main className={'Map__content-item'}>
                        {mainList.map((item, index) => (
                            <Item key={index}>
                                <Icon> {GetIcon(item.icon)}</Icon>
                                <Duration>
                                    <span>{item.duration}</span>
                                    <span>мин</span>
                                </Duration>
                                <Object dangerouslySetInnerHTML={{ __html: item.object }} />
                            </Item>
                        ))}
                    </List>
                )}
                {secondaryList && (
                    <List className={'Map__content-item'}>
                        {secondaryList.map((item, index) => (
                            <Item key={index}>
                                <Object dangerouslySetInnerHTML={{ __html: item.object }} />
                                <Icon> {GetIcon(item.icon)}</Icon>
                                <Duration>
                                    <span>{item.duration}</span>
                                    <span>мин</span>
                                </Duration>
                            </Item>
                        ))}
                    </List>
                )}
            </Content>
        </Container>
    );
};

export default Map;
