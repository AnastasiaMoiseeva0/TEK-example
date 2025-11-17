import styled, { css } from 'styled-components';
import { color, font, gradient, mediaBreakpointDown, mediaBreakpointUp, vw } from '@/style/mixins';
import Image from '@/components/common/Image/Image';
import variables from '@/style/variables';

export const Container = styled.div<{ isWhiteBg?: boolean; direction?: 'rtl' | 'ltr' }>`
    position: relative;
    width: 100vw;
    background: ${(props) => (props.isWhiteBg === true ? 'white' : `${gradient('grBlue3')}`)};
    color: ${(props) => (props.isWhiteBg === true ? `${color('primary')}` : `${color('white')}`)};
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    grid-template-rows: min-content;
    grid-template-areas: 'image text';
    ${(props) => (props.direction === 'ltr' ? `grid-template-areas: 'text image'` : '')};

    ${(props) => (props.direction === 'ltr' ? ltrContainerPaddings : containerPaddings)}

    &:after {
        pointer-events: none;
        content: '';
        display: block;
        width: 50vw;
        height: 85px;
        position: absolute;
        right: 0;
        top: -2px;

        background: ${(props) => (props.isWhiteBg === true ? '' : 'linear-gradient(180deg, #08114e 51%, transparent 99%)')};
    }

    ${mediaBreakpointUp('md')} {
        display: grid;
        row-gap: 48px;

        &:after {
            z-index: 4;
        }
    }

    ${mediaBreakpointUp('lg')} {
        row-gap: 70px;
    }

    ${mediaBreakpointUp('xxl')} {
        row-gap: 100px;
    }

    ${mediaBreakpointUp('fhd')} {
        row-gap: ${vw(110)};
    }
`;

const ltrContainerPaddings = css`
    ${mediaBreakpointDown('md')} {
        grid-template-rows: max-content;
        padding: 50px ${variables.offset.mobile}px 67px;
    }

    ${mediaBreakpointUp('md')} {
        grid-template-areas: 'text image';
        grid-template-columns: 1fr max-content;
        padding: 60px ${variables.offset.tablet}px 67px;
    }

    ${mediaBreakpointUp('lg')} {
        padding: 60px ${vw(variables.offset.tablet, 'xl')} 60px 97px;
    }

    ${mediaBreakpointUp('xxl')} {
        padding: 70px ${vw(variables.offset.tablet, 'xxl')} 70px 109px;
    }

    ${mediaBreakpointUp('fhd')} {
        padding: ${vw(100)} ${vw(variables.offset.desktop, 'fhd')} ${vw(100)} ${vw(145)};
    }
`;

const containerPaddings = css`
    ${mediaBreakpointDown('md')} {
        grid-template-columns: min-content 1fr;
        padding: 50px ${variables.offset.mobile}px 67px;
    }

    ${mediaBreakpointUp('md')} {
        grid-template-areas: 'image text';
        grid-template-columns: min-content 1fr;
        padding: 60px ${variables.offset.tablet}px 67px;
    }

    ${mediaBreakpointUp('lg')} {
        padding: 60px 97px 60px ${vw(variables.offset.tablet, 'xl')};
    }

    ${mediaBreakpointUp('xxl')} {
        padding: 70px 109px 70px ${vw(variables.offset.tablet, 'xxl')};
    }

    ${mediaBreakpointUp('fhd')} {
        padding: ${vw(100)} ${vw(145)} ${vw(100)} ${vw(variables.offset.desktop, 'fhd')};
    }
`;

const wrapperPaddingsRtl = css`
    ${mediaBreakpointUp('md')} {
        padding-left: 44px;
    }

    ${mediaBreakpointUp('lg')} {
        padding-left: 70px;
    }

    ${mediaBreakpointUp('xxl')} {
        padding-left: 76px;
    }

    ${mediaBreakpointUp('fhd')} {
        padding-left: ${vw(95)};
    }
`;

const wrapperPaddingsLtr = css`
    ${mediaBreakpointUp('md')} {
        padding-right: 44px;
    }

    ${mediaBreakpointUp('lg')} {
        padding-right: 70px;
    }

    ${mediaBreakpointUp('xxl')} {
        padding-right: 76px;
    }

    ${mediaBreakpointUp('fhd')} {
        padding-right: ${vw(95)};
    }
`;

export const Wrapper = styled.article<{ direction?: 'rtl' | 'ltr' }>`
    align-self: flex-start;
    grid-area: ${(props) => (props.direction === 'ltr' ? 'text' : 'auto / text')};

    ${(props) => (props.direction === 'ltr' ? wrapperPaddingsLtr : wrapperPaddingsRtl)};

    ${mediaBreakpointUp('md')} {
        padding-top: 34px;
    }

    ${mediaBreakpointUp('lg')} {
        padding-top: 57px;
    }

    ${mediaBreakpointUp('xxl')} {
        padding-top: 65px;
    }

    ${mediaBreakpointUp('fhd')} {
        padding-top: ${vw(86)};
    }
`;

export const Img = styled(Image)`
    height: 380px;
    width: 335px;
    border-radius: 28px;
    position: relative;

    ${mediaBreakpointUp('md')} {
        position: absolute;

        width: 249px;
        height: 352px;
        border-radius: 26px;
    }

    ${mediaBreakpointUp('xl')} {
        width: 488px;
        height: 600px;
        border-radius: 43px;
    }

    ${mediaBreakpointUp('xxl')} {
        width: 555px;
        height: 660px;
        border-radius: 48px;
    }

    ${mediaBreakpointUp('fhd')} {
        width: ${vw(730)};
        height: ${vw(850)};
        border-radius: ${vw(60)};
    }
`;

export const StickyWrapper = styled.div<{ direction?: 'rtl' | 'ltr' }>`
    grid-area: ${(props) => (props.direction === 'ltr' ? 'image' : 'auto / image')};

    z-index: 1;
    flex-shrink: 0;
    align-self: baseline;
    height: 100%;
    overflow: visible;
    width: ${vw(335, 'xs')};
    position: relative;

    &:last-of-type {
        ${Img} {
            position: inherit;
        }
    }

    ${mediaBreakpointUp('md')} {
        position: sticky;
        overflow: hidden;
        width: ${vw(249, 'md')};
    }

    ${mediaBreakpointUp('xl')} {
        width: ${vw(488, 'xl')};
    }

    ${mediaBreakpointUp('xxl')} {
        width: ${vw(555, 'xxl')};
    }

    ${mediaBreakpointUp('fhd')} {
        width: ${vw(730)};
    }
`;

export const ImgWrapper = styled.div<{ direction?: 'rtl' | 'ltr' }>`
    grid-area: ${(props) => (props.direction === 'ltr' ? 'image' : 'auto / image')};

    z-index: 1;
    flex-shrink: 0;
    align-self: baseline;
    height: 100%;
    overflow: visible;
    width: ${vw(335, 'xs')};
    position: relative;

    &:last-of-type {
        ${Img} {
            position: inherit;
        }
    }

    ${mediaBreakpointUp('md')} {
        width: ${vw(249, 'md')};
    }

    ${mediaBreakpointUp('xl')} {
        width: ${vw(488, 'xl')};
    }

    ${mediaBreakpointUp('xxl')} {
        width: ${vw(555, 'xxl')};
    }

    ${mediaBreakpointUp('fhd')} {
        width: ${vw(730)};
    }
`;

export const Title = styled.h2`
    position: relative;
    ${font('h6')};
    text-transform: uppercase;
    opacity: 0.3;
    margin-top: 30px;

    ${mediaBreakpointUp('md')} {
        margin-top: 0;
    }
`;

export const Text = styled.div`
    position: relative;
    ${font('text1')};
    z-index: 1;
    margin-top: 30px;
    margin-bottom: 50px;
    hyphens: manual;

    ${mediaBreakpointUp('md')} {
        margin-bottom: 0;
    }

    ${mediaBreakpointUp('lg')} {
        margin-top: 50px;
    }

    ${mediaBreakpointUp('xxl')} {
        margin-top: 60px;
    }

    ${mediaBreakpointUp('fhd')} {
        margin-top: ${vw(80)};
    }

    p:not(:last-child) {
        margin-bottom: 50px;
    }
`;
