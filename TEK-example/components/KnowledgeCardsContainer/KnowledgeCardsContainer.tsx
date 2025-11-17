import React, { useEffect, useMemo, useState } from 'react';
import useTranslation from '@/hooks/useTranslation';
import { useRouter } from 'next/router';
import { Container, SearchTitle } from './KnowledgeCardsContainer.styled';
import { BaseOffsetsUI, IEducationEvent, IPost, IPostCard } from '@/interfaces';
import { useFetching } from '@/hooks/useFetching';
import { getContentFetch } from '@/lib/api';
import LeadText from '../LeadText/LeadText';
import { updateDataKnowledgePosts } from './KnowledgeContainerHelper';
import { declineWords } from '@/helpers';
import useIsMatches from '@/hooks/useIsMatches';
import KnowledgeCards from './KnowledgeCards';
import TagsFilter from './TagsFilter';
import KnowledgeSlider from '../KnowledgeSlider/KnowledgeSlider';

const words: Record<string, Record<string, string[]>> = {
    ru: {
        results: ['результат', 'результата', 'результатов'],
        found: ['Найден', 'Найдено', 'Найдено']
    },
    en: {
        results: ['result', 'results', 'results'],
        found: ['Found', 'Found', 'Found']
    }
};

export const getDeclineWord = (activeParamsCount: number, locale?: string) => {
    const itemWords = words[locale === 'ru' ? 'ru' : 'en'];
    const begin = declineWords(activeParamsCount, itemWords.found);
    const ending = declineWords(activeParamsCount, itemWords.results);

    return `${begin} ${activeParamsCount} ${ending}`;
};

interface ListingNewsProps extends BaseOffsetsUI {
    errMessage: string;
    posts: IPostCard[];
    postsTotalPages?: number;
    bestPosts: IPostCard[];
    startPosts: IPostCard[];
    totalPage?: number;
    totalPosts?: number;
    events: IEducationEvent[];
    filters?: { title: string; id: number }[];
    bgColor?: 'Bg-Light' | 'white';
    title?: string;
    bestTitle?: string;
    startTitle?: string;
}

interface IFetch {
    items: IPost[];
    best: IPost[];
    start: IPost[];
    meta: {
        current_page: number;
        last_page: number;
        total: number;
    };
    total?: number;
    offset?: number;
    limit?: number;
    lector?: string | number;
}

const KnowledgeCardsContainer: React.FC<ListingNewsProps> = ({
    filters,
    topOffset,
    bottomOffset,
    bgColor = 'white',
    title,
    bestTitle,
    startTitle,
    posts,
    postsTotalPages,
    bestPosts,
    startPosts,
    totalPosts
}) => {
    const { t } = useTranslation('common');
    const router = useRouter();
    const [currentPosts, setCurrentPosts] = useState<IPostCard[]>(updateDataKnowledgePosts(posts, '/knowledge') || []);
    const [currentBestPosts, setCurrentBestPosts] = useState<IPostCard[]>(updateDataKnowledgePosts(bestPosts, '/knowledge') || []);
    const [currentStartPosts, setCurrentStartPosts] = useState<IPostCard[]>(updateDataKnowledgePosts(startPosts, '/knowledge') || []);
    const [currentTitle, setCurrentTitle] = useState<string | null>(null);

    const [totalPages, setTotalPages] = useState({
        currentPage: 1,
        totalPageCount: postsTotalPages || 1,
        totalItemsCount: totalPosts || 1
    });

    const [isShowMore, setIsShowMore] = useState(false);

    const isMobile = useIsMatches('md', false);
    const isTablet = useIsMatches('xl', false);

    async function fetch(params: any, page?: number): Promise<IFetch> {
        return (
            await getContentFetch('/knowledge-bases', {
                ...params,
                page,
                count: params.count,
                locale: router.locale
            })
        ).data as unknown as IFetch;
    }

    const [postsFetching, isPostsLoading] = useFetching(async (params: any) => {
        let response: IFetch | null = null;

        response = await fetch(
            {
                ...params,
                count: params.count,
                locale: router.locale
            },
            isShowMore ? params.page : 1
        );

        const newData = updateDataKnowledgePosts(response?.items || [], '/knowledge');

        setCurrentPosts((prev) => (isShowMore ? [...prev, ...newData] : newData));
        setCurrentBestPosts(updateDataKnowledgePosts(response?.best || [], '/knowledge'));
        setCurrentStartPosts(updateDataKnowledgePosts(response?.start || [], '/knowledge'));

        setIsShowMore(false);
        setTotalPages({
            currentPage: response?.meta?.['current_page'] || 1,
            totalPageCount: response?.meta?.['last_page'] || 1,
            totalItemsCount: response?.meta?.['total'] || 0
        });
    });

    const [hasChanged, setHasChanged] = useState(false);

    useEffect(() => {
        const { tags, search } = router.query;
        const postPage = totalPages.currentPage;

        if (hasChanged) {
            return;
        }

        if (router.isReady && ([tags, search, isMobile, isTablet].some(Boolean) || postPage !== 1)) {
            setHasChanged(true);
        }
    }, [router.query, router.isReady, totalPages.currentPage, isMobile, isTablet]);

    useEffect(() => {
        const { tags, search } = router.query;
        const postPage = totalPages.currentPage;

        if (!hasChanged) {
            return;
        }

        const count = isMobile ? 3 : isTablet ? 6 : 9;

        const timer = setTimeout(() => {
            postsFetching({
                page: postPage,
                count,
                ...(tags && tags !== 'all' ? { 'tags[]': tags } : {}),
                ...((tags && tags !== 'all') || search ? {} : { 'with-sliders': true }),
                ...(search ? { search } : {})
            });
        }, 15);

        return () => clearTimeout(timer);
    }, [router.query, hasChanged, totalPages.currentPage, isMobile, isTablet]);

    useEffect(() => {
        if (router.query?.search) {
            setCurrentTitle(getDeclineWord(totalPages.totalItemsCount, router.locale));
        } else if (router.query?.tags && router.query?.tags !== 'all' && tagsFilters) {
            const tag = tagsFilters.find((t) => `${t.id}` === router.query?.tags);

            setCurrentTitle(tag ? tag.title : null);
        } else {
            setCurrentTitle(title || null);
        }
    }, [totalPages.totalItemsCount, router.locale, router.query?.search, router.query?.postPage, router.query?.tags]);

    const tagsFilters = useMemo(() => {
        const allCategory = { title: t('allSections'), id: 'all' };
        if (filters) return [allCategory, ...filters];
    }, []);

    function onPageChange(page: number) {
        setIsShowMore(true);
        setTotalPages((prev) => ({
            ...prev,
            currentPage: page
        }));
    }

    return (
        <Container topOffset={topOffset} bottomOffset={bottomOffset} bgColor={bgColor}>
            {tagsFilters && !router.query?.search && (
                <TagsFilter tagsFilters={tagsFilters} isPostsLoading={isPostsLoading} onTagChange={() => setIsShowMore(false)} />
            )}

            {bestTitle && currentBestPosts?.length ? (
                <KnowledgeSlider content={{ title: bestTitle, posts: currentBestPosts }} bottomOffset="xxxl" />
            ) : null}

            {startTitle && currentStartPosts?.length ? (
                <KnowledgeSlider content={{ title: startTitle, posts: currentStartPosts }} bottomOffset="xxxl" />
            ) : null}

            {currentTitle && !router.query?.search && <LeadText title={currentTitle} topOffset="none" bottomOffset="xl" titleIsH2 />}
            {router.query?.search && currentTitle && <SearchTitle dangerouslySetInnerHTML={{ __html: currentTitle }}></SearchTitle>}

            <KnowledgeCards
                topOffset={topOffset}
                bottomOffset={bottomOffset}
                isPostsLoading={isPostsLoading}
                currentPosts={currentPosts}
                totalPageCount={totalPages.totalPageCount}
                currentPage={totalPages.currentPage}
                onPageChange={onPageChange}
            />
        </Container>
    );
};

export default KnowledgeCardsContainer;
