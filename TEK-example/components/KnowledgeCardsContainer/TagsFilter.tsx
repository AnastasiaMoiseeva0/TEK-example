import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import NewTags from '../NewTags/NewTags';
import { NewsTagsContainer } from './KnowledgeCardsContainer.styled';

interface TagsFilterProps {
    tagsFilters: {
        title: string;
        id: number | string;
    }[];
    isPostsLoading: boolean;
    onTagChange: () => void;
}

const TagsFilter: React.FC<TagsFilterProps> = ({ tagsFilters, isPostsLoading, onTagChange }) => {
    const router = useRouter();

    const [firstTagActive, setFirstTagActive] = useState(-1);

    const onChangeTag = async (tagIndex: number) => {
        if (isPostsLoading || !tagsFilters) return;

        onTagChange();
        const tag = tagsFilters[tagIndex]?.id;

        await router.push(
            {
                query: {
                    ...(tag && { tags: `${tag}` })
                }
            },
            undefined,
            {
                shallow: true
            }
        );
    };

    useEffect(() => {
        if (router.isReady && router.query?.tags && tagsFilters) {
            const tagIndex = tagsFilters.map((tag) => `${tag.id}`).indexOf(router.query['tags'] as string);
            if (tagIndex && tagIndex > 0) setFirstTagActive(tagIndex);
            if (tagIndex === -1) onChangeTag(0);
        } else if (!router.query.search) {
            setFirstTagActive(0);
        }
    }, [router.isReady]);

    return (
        <NewsTagsContainer>
            <NewTags
                tagsHeader={tagsFilters.map((tag) => tag.title)}
                hasSideOffsets={false}
                disabled={isPostsLoading}
                firstTagActive={firstTagActive}
                onClickTag={onChangeTag}
                bottomOffset={'xl'}
                topOffset={'none'}
                bg={'Bg-Light'}
                withoutPagination
            />
        </NewsTagsContainer>
    );
};

export default TagsFilter;
