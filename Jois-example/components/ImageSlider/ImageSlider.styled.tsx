import styled from 'styled-components';
import { color, font, mediaBreakpointUp, vw } from '@/style/mixins';
import { Container as CircleBtn } from '@/components/ui/CircleBtn/CircleBtn.styled';
import variables from '@/style/variables';
import SliderNav from '@/components/blocks/SliderNav/SliderNav';
import Picture from '@/components/common/Picture/Picture';
import { Colors } from '@/style/colors';

export const Container = styled.div<{ backgroundColor?: Colors }>`
    position: relative;
    width: 100vw;
    height: 100%;
    padding-top: 20px;
    z-index: 1;
    padding-bottom: 20px;
    padding-left: ${variables.offset.mobile}px;
    background-color: ${({ backgroundColor }) => (backgroundColor ? color(backgroundColor) : '')};

    ${mediaBreakpointUp('md')} {
        padding-left: ${variables.offset.tablet}px;
        padding-top: 30px;
        padding-bottom: 30px;
    }

    ${mediaBreakpointUp('xl')} {
        padding-top: 40px;
        padding-bottom: 40px;
        padding-left: 0;
    }

    ${mediaBreakpointUp('fhd')} {
        padding-top: ${vw(60, 'fhd')};
        padding-bottom: ${vw(60, 'fhd')};
    }

    .swiper-slide {
        width: fit-content;
        user-select: none;
    }
`;

export const ArrowContainer = styled.div`
    display: flex;
    flex-direction: column-reverse;
    align-items: flex-start;
    position: absolute;
    z-index: 1;
    left: 30px;
    bottom: 30px;

    ${mediaBreakpointUp('md')} {
        left: ${vw(30, 'md')};
        display: grid;
        grid-template-columns: minmax(${vw(82, 'md')}, max-content) 1fr ${vw(82, 'md')};
        width: ${vw(659 - 20 - 20, 'md')};
    }

    ${mediaBreakpointUp('lg')} {
        bottom: ${vw(40, 'xl')};
        right: ${vw(111, 'xl')};

        left: ${vw(111, 'xl')};
        grid-template-columns: minmax(${vw(103, 'lg')}, max-content) 1fr ${vw(150, 'lg')};
    }

    ${mediaBreakpointUp('xxl')} {
        bottom: ${vw(50, 'xxl')};
        right: ${vw(127, 'xxl')};
        left: ${vw(128, 'xxl')};
        grid-template-columns: minmax(${vw(116, 'xxl')}, max-content) 1fr ${vw(170, 'xxl')};
    }

    ${mediaBreakpointUp('fhd')} {
        bottom: ${vw(60, 'fhd')};
        right: ${vw(185, 'fhd')};
        left: ${vw(185)};
        grid-template-columns: minmax(${vw(154, 'fhd')}, max-content) 1fr ${vw(210, 'fhd')};
    }

    ${CircleBtn} {
        svg {
            path {
                stroke: ${color('white')};
            }
        }
    }
`;

export const Nav = styled(SliderNav)`
    ${mediaBreakpointUp('xs')} {
        &.SliderNav {
            display: none;
        }
    }

    ${mediaBreakpointUp('lg')} {
        &.SliderNav {
            display: flex;
        }
    }
`;

export const Text = styled.h5`
    ${font('h5-sb')};
    color: ${color('white')};
    justify-self: center;
    padding-bottom: ${vw(8, 'xs')};

    ${mediaBreakpointUp('md')} {
        padding-bottom: 0px;
    }
`;

export const IconSliderWrapper = styled.div`
    position: absolute;
    width: ${vw(90, 'xs')};
    left: ${vw(40, 'xs')};
    bottom: 50px;
    z-index: 2;
    ${font('h5-sb')};
    color: ${color('white')};
    pointer-events: none;

    ${mediaBreakpointUp('md')} {
        width: ${vw(160, 'md')};
        left: ${vw(90, 'md')};

        bottom: ${vw(50, 'md')};
    }

    ${mediaBreakpointUp('lg')} {
        width: ${vw(230, 'xl')};
        left: ${vw(111, 'xl')};
        bottom: ${vw(57, 'xl')};
    }

    ${mediaBreakpointUp('xxl')} {
        width: ${vw(140, 'xxl')};
        left: ${vw(127, 'xxl')};
        bottom: ${vw(70, 'xxl')};
    }

    ${mediaBreakpointUp('fhd')} {
        width: ${vw(160)};
        left: ${vw(185)};
        bottom: ${vw(85)};
    }

    .swiper-slide {
        user-select: none;
        width: 100% !important;
        transition: opacity 0.4s;
    }
`;
export const SlideImageCount = styled.div`
    ${font('h5-sb')};
    color: ${color('white')};
    span {
        display: inline-block;
        width: 35px;
        &:first-child {
            ${mediaBreakpointUp('lg')} {
                width: ${vw(45, 'xl')};
            }
            ${mediaBreakpointUp('xxl')} {
                width: ${vw(54, 'xxl')};
            }
            ${mediaBreakpointUp('fhd')} {
                width: ${vw(63)};
            }
        }
        &:last-child {
            text-align: right;
            ${mediaBreakpointUp('lg')} {
                width: ${vw(50, 'xl')};
            }
            ${mediaBreakpointUp('xxl')} {
                width: ${vw(60, 'xxl')};
            }
            ${mediaBreakpointUp('fhd')} {
                width: ${vw(71)};
            }
        }
    }
`;

export const Filler = styled(Picture)`
    user-select: none;
    pointer-events: none;
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 170px;
    z-index: 4;

    ${mediaBreakpointUp('md')} {
        height: 150px;
    }

    ${mediaBreakpointUp('lg')} {
        height: ${vw(325, 'xl')};
    }
`;
