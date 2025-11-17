import styled from 'styled-components';
import { offset, color, mediaBreakpointUp } from '@/style/mixins';
import { PaginationMore } from '@/components/blocks/Pagination/Pagination.styled';
import { BaseOffsetsUI } from '@/interfaces';
import { Colors } from '@/style/colors';
import { Container as CircularAnimation } from '@/components/blocks/CircularAnimation/CircularAnimation.styled';
import { Container as Spacer } from '@/components/common/Spacer/Spacer.styled';
import { TagsHeader } from '../NewTags/NewTags.styled';

export const Container = styled.div<
    BaseOffsetsUI & {
        bgColor?: Colors;
    }
>`
    ${({ topOffset }) => topOffset && offset(topOffset, 'padding-top')};
    ${({ bottomOffset }) => bottomOffset && offset(bottomOffset, 'padding-bottom')};
    ${({ bgColor }) => bgColor && `background-color: ${color(bgColor)};`};

    &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        z-index: -1;
        width: 100%;
        height: 100%;
    }

    ${CircularAnimation} {
        display: flex;
        justify-content: center;
        ${offset('xxl', 'margin-top')};
        ${offset('xxxl', 'margin-bottom')};
    }

    ${PaginationMore} {
        & > button {
            width: 100%;

            ${mediaBreakpointUp('md')} {
                width: fit-content;
            }
        }

        ${offset('xl', 'margin-top')};
        ${offset('main', 'padding-bottom')};
    }

    ${Spacer} {
        display: grid;
        row-gap: 30px;

        ${mediaBreakpointUp('md')} {
            grid-template-columns: repeat(2, 1fr);
            column-gap: 16px;
            row-gap: 50px;
        }

        ${mediaBreakpointUp('xl')} {
            grid-template-columns: repeat(3, 1fr);
            column-gap: 16px;
            row-gap: 60px;
        }
    }
`;

export const SearchTitle = styled.p`
    ${offset('xs', 'margin-top')};
    ${offset('xxl', 'margin-bottom')};
    padding: 0 20px 20px;

    ${mediaBreakpointUp('md')} {
        padding-bottom: 24px;
    }

    ${mediaBreakpointUp('xl')} {
        padding: 0;
        padding-bottom: 32px;
    }
`;

export const NewsTagsContainer = styled.div<{ shouldShowDropdownSearch?: boolean }>`
    ${offset('xl', 'margin-top')}
    padding: 0 20px;

    ${mediaBreakpointUp('xl')} {
        padding: 0;
    }

    ${TagsHeader} {
        ${offset('xxl', 'margin-bottom')};
        padding-bottom: 20px;

        ${mediaBreakpointUp('md')} {
            padding-bottom: 32px;
        }
    }
`;

export const CircularAnimationContainer = styled.div`
    ${CircularAnimation} {
        display: flex;
        justify-content: center;
        ${offset('xxl', 'margin-top')};
        ${offset('xxxl', 'margin-bottom')};
    }
`;
