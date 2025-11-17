import styled, { css } from 'styled-components';
import { color, font, sideOffset, mediaBreakpointUp, vw, gradient } from '@/style/mixins';
import Picture from '@/components/common/Picture/Picture';
import Button from '@/components/ui/Button/Button';
import variables from '@/style/variables';

export const Container = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-end;
    width: 100vw;
    min-height: 1036px;
    color: ${color('white')};
    background-image: ${gradient('grBgBlue1')};

    ${mediaBreakpointUp('md')} {
        min-height: 1211px;
    }

    ${mediaBreakpointUp('lg')} {
        flex-direction: row;
        align-items: stretch;
        min-height: ${vw(720, 'xl')};
    }

    ${mediaBreakpointUp('xxl')} {
        min-height: ${vw(810, 'xxl')};
    }

    ${mediaBreakpointUp('fhd')} {
        min-height: ${vw(1080)};
    }
`;

export const Bg = styled(Picture)`
    position: absolute;
    display: flex;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    pointer-events: none;
    user-select: none;
`;

export const Content = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    ${sideOffset('margin')};
    margin-top: ${vw(45, 'xs')};

    ${mediaBreakpointUp('md')} {
        margin-top: ${vw(60, 'md')};
    }

    ${mediaBreakpointUp('lg')} {
        width: ${vw(387, 'xl')};
        margin-top: ${vw(80, 'xl')};
    }

    ${mediaBreakpointUp('xxl')} {
        width: ${vw(440, 'xxl')};
        margin-top: ${vw(88, 'xxl')};
    }

    ${mediaBreakpointUp('fhd')} {
        width: ${vw(580)};
        margin-top: ${vw(135)};
    }
`;

export const Title = styled.h2`
    margin-bottom: 40px;
    ${font('h3')};
    text-transform: uppercase;

    ${mediaBreakpointUp('md')} {
        margin-bottom: ${vw(45, 'md')};
    }

    ${mediaBreakpointUp('lg')} {
        margin-bottom: ${vw(70, 'xl')};
    }

    ${mediaBreakpointUp('xxl')} {
        margin-bottom: 80px;
    }

    ${mediaBreakpointUp('fhd')} {
        margin-bottom: ${vw(80)};
    }
`;

export const Item = styled.li`
    display: flex;
`;

export const Icon = styled.div`
    svg {
        display: block;
        width: 100%;
        height: 100%;
    }
`;

export const Duration = styled.p`
    span {
        &:last-child {
            ${font('text4')};
            opacity: 0.5;
        }
    }
`;

export const Object = styled.p`
    ${font('text2')};
`;

export const List = styled.ul<{ main?: boolean }>`
    list-style: none;

    ${({ main }) =>
        main
            ? css`
                  display: flex;
                  flex-wrap: wrap;
                  align-items: flex-start;
                  align-content: flex-start;
                  justify-content: space-between;
                  flex-basis: 100%;
                  row-gap: 20px;
                  margin-bottom: 20px;

                  ${mediaBreakpointUp('md')} {
                      row-gap: 30px;
                      width: ${vw(450, 'md')};
                      margin-bottom: ${vw(65, 'md')};
                  }

                  ${mediaBreakpointUp('lg')} {
                      width: auto;
                      margin-bottom: 0;
                  }

                  ${mediaBreakpointUp('xxl')} {
                      row-gap: ${vw(30, 'xxl')};
                  }

                  ${mediaBreakpointUp('fhd')} {
                      row-gap: ${vw(40)};
                  }
              `
            : css`
                  display: flex;
                  flex-direction: column;
                  justify-content: flex-start;
                  flex-wrap: wrap;
                  margin-bottom: 62px;

                  ${mediaBreakpointUp('md')} {
                      flex-direction: row;
                      justify-content: space-between;
                      row-gap: 10px;
                      width: ${vw(563, 'md')};
                      margin-bottom: ${vw(80, 'md')};
                  }

                  ${mediaBreakpointUp('lg')} {
                      flex-direction: column;
                      justify-content: flex-start;
                      row-gap: normal;
                      width: auto;
                      margin-bottom: ${vw(55, 'xl')};
                  }

                  ${mediaBreakpointUp('xxl')} {
                      margin-bottom: ${vw(60, 'xxl')};
                  }

                  ${mediaBreakpointUp('fhd')} {
                      margin-bottom: ${vw(80)};
                  }
              `}

    ${Item} {
        ${({ main }) =>
            main
                ? css`
                      width: 48%;
                      flex-wrap: wrap;
                      row-gap: 3px;

                      ${mediaBreakpointUp('md')} {
                          row-gap: ${vw(6, 'md')};
                      }

                      ${mediaBreakpointUp('lg')} {
                          row-gap: ${vw(10, 'xl')};
                      }

                      ${mediaBreakpointUp('xxl')} {
                          row-gap: ${vw(17, 'xxl')};
                      }

                      ${mediaBreakpointUp('fhd')} {
                          row-gap: ${vw(5)};
                      }
                  `
                : css`
                      align-items: flex-end;

                      &:not(:last-child) {
                          ${mediaBreakpointUp('md')} {
                              width: 48%;
                          }
                          ${mediaBreakpointUp('lg')} {
                              width: auto;
                              margin-bottom: 16px;
                          }
                          ${mediaBreakpointUp('xxl')} {
                              margin-bottom: ${vw(16, 'xxl')};
                          }
                          ${mediaBreakpointUp('fhd')} {
                              margin-bottom: ${vw(20)};
                          }
                      }
                  `}
    }

    ${Icon} {
        ${({ main }) =>
            main
                ? css`
                      width: 23px;
                      height: 36px;
                      margin-right: 6px;

                      ${mediaBreakpointUp('md')} {
                          width: ${vw(26, 'md')};
                          height: ${vw(40, 'md')};
                          margin-right: 7px;
                      }

                      ${mediaBreakpointUp('lg')} {
                          width: ${vw(36, 'xl')};
                          height: ${vw(36, 'xl')};
                          margin-right: 8px;
                      }

                      ${mediaBreakpointUp('xxl')} {
                          width: ${vw(42, 'xxl')};
                          height: ${vw(42, 'xxl')};
                          margin-right: 10px;
                      }

                      ${mediaBreakpointUp('fhd')} {
                          width: ${vw(42)};
                          height: ${vw(65)};
                          margin-right: ${vw(15)};
                      }
                  `
                : css`
                      width: 23px;
                      height: 36px;
                      margin-left: 18px;
                      margin-right: 10px;

                      ${mediaBreakpointUp('md')} {
                          width: ${vw(26, 'md')};
                          height: ${vw(30, 'md')};
                          margin-left: 15px;
                      }

                      ${mediaBreakpointUp('lg')} {
                          width: 24px;
                          height: 24px;
                      }

                      ${mediaBreakpointUp('xxl')} {
                          margin-left: 20px;
                          width: 28px;
                          height: 28px;
                      }

                      ${mediaBreakpointUp('fhd')} {
                          width: ${vw(36)};
                          height: ${vw(36)};
                          margin-left: ${vw(20)};
                          margin-right: ${vw(10)};
                      }
                  `}
    }

    ${Duration} {
        ${({ main }) =>
            main
                ? css`
                      span {
                          &:first-child {
                              ${font('h4')};
                          }
                          &:last-child {
                              display: inline-block;
                              margin-left: 4px;
                              ${mediaBreakpointUp('lg')} {
                                  margin-left: 6px;
                              }
                              ${mediaBreakpointUp('fhd')} {
                                  margin-left: ${vw(6)};
                                  transform: translateY(${vw(-4)});
                              }
                          }
                      }
                  `
                : css`
                      span {
                          &:first-child {
                              ${font('text2')};
                          }
                          &:last-child {
                              margin-left: 6px;

                              ${mediaBreakpointUp('fhd')} {
                                  margin-left: ${vw(6)};
                              }
                          }
                      }
                  `}
    }

    ${Object} {
        ${({ main }) =>
            main &&
            css`
                flex-basis: 100%;
            `}
    }
`;

export const Btn = styled(Button)`
    align-self: flex-end;
    margin-left: ${vw(variables.offset.mobile, 'xs')};
    margin-right: auto;
    margin-bottom: 0;

    ${mediaBreakpointUp('md')} {
        margin-left: ${variables.offset.tablet}px;
    }

    ${mediaBreakpointUp('lg')} {
        margin-bottom: ${vw(40, 'xl')};
    }

    ${mediaBreakpointUp('xxl')} {
        margin-bottom: ${vw(50, 'xxl')};
    }

    ${mediaBreakpointUp('fhd')} {
        margin-left: ${vw(variables.offset.desktop)};
        margin-bottom: ${vw(60)};
    }
`;
