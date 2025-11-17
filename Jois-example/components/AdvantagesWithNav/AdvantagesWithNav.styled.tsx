import styled from 'styled-components';
import { color, font, mediaBreakpointDown, mediaBreakpointUp, vw } from '@/style/mixins';
import { Header } from '@/components/blocks/Slider1/Slider1.styled';
import { Container as SliderNav } from '@/components/blocks/SliderNav/SliderNav.styled';
import { Container as Slide1 } from '@/components/blocks/Slide1/Slide1.styled';
import variables from '@/style/variables';
import { Colors } from '@/style/colors';

export const Container = styled.div`
    position: relative;
    width: 100vw;
    padding: 60px 0;

    ${mediaBreakpointUp('md')} {
        padding: 80px 0;
    }
    ${mediaBreakpointUp('lg')} {
        padding-top: ${vw(100, 'xl')};
        padding-bottom: ${vw(60, 'xl')};
    }
    ${mediaBreakpointUp('xxl')} {
        padding-top: ${vw(110, 'xxl')};
        padding-bottom: ${vw(70, 'xxl')};
    }
    ${mediaBreakpointUp('fhd')} {
        padding-top: ${vw(150)};
        padding-bottom: ${vw(140)};
    }

    ${Header} {
        margin-bottom: 50px;
        margin-right: ${vw(variables.offset.mobile, 'xs')};

        ${mediaBreakpointUp('lg')} {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            flex-shrink: 0;
            width: ${vw(387, 'xl')};
            margin-right: 223px;
            margin-bottom: 0;
        }

        ${mediaBreakpointUp('xxl')} {
            width: ${vw(435, 'xxl')};
            margin-right: 255px;
        }

        ${mediaBreakpointUp('fhd')} {
            width: ${vw(580)};
            margin-right: ${vw(320)};
        }
    }

    ${SliderNav} {
        ${mediaBreakpointDown('lg')} {
            display: none;
        }
    }

    .swiper-slide {
        width: fit-content !important;
        margin-right: 28px;
        padding-top: 70px;

        ${mediaBreakpointUp('md')} {
            margin-right: 30px;
            padding-top: 90px;
        }

        ${mediaBreakpointUp('lg')} {
            margin-right: 40px;
            padding-top: 140px;
        }

        ${mediaBreakpointUp('xxl')} {
            margin-right: 50px;
            padding-top: 160px;
        }

        ${mediaBreakpointUp('fhd')} {
            margin-right: 60px;
            padding-top: 222px;
        }

        &:nth-child(odd) {
            ${Slide1} {
                transform: translateY(-70px);

                ${mediaBreakpointUp('md')} {
                    transform: translateY(-90px);
                }

                ${mediaBreakpointUp('lg')} {
                    transform: translateY(-110px);
                }

                ${mediaBreakpointUp('xxl')} {
                    transform: translateY(-120px);
                }

                ${mediaBreakpointUp('fhd')} {
                    transform: translateY(-160px);
                }
            }
        }
    }
`;

export const Title = styled.h2<{ textColor?: Colors }>`
    position: relative;
    margin-bottom: 30px;
    ${font('h3')};
    color: ${({ textColor }) => `${color(textColor || 'primary')}`};
    text-transform: uppercase;

    ${mediaBreakpointUp('md')} {
        margin-bottom: 20px;
    }

    ${mediaBreakpointUp('lg')} {
        margin-bottom: 30px;
    }

    ${mediaBreakpointUp('xxl')} {
        margin-bottom: ${vw(30, 'xxl')};
    }

    ${mediaBreakpointUp('fhd')} {
        margin-bottom: ${vw(40)};
    }
`;

export const Text = styled.p<{ textColor?: Colors }>`
    position: relative;
    ${font('text3')};
    color: ${({ textColor }) => `${color(textColor || 'primary')}`};

    ${mediaBreakpointUp('md')} {
        width: ${vw(571, 'md')};
    }

    ${mediaBreakpointUp('lg')} {
        width: ${vw(387, 'xl')};
        margin-bottom: ${vw(60, 'xl')};
    }

    ${mediaBreakpointUp('xxl')} {
        width: ${vw(435, 'xxl')};
        margin-bottom: ${vw(75, 'xxl')};
    }

    ${mediaBreakpointUp('fhd')} {
        width: ${vw(580)};
        margin-bottom: ${vw(100)};
    }
`;
