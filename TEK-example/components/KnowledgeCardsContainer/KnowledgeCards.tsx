import React from 'react';
import useTranslation from '@/hooks/useTranslation';
import { Container } from './KnowledgeCardsContainer.styled';
import { BaseOffsetsUI, IPostCard } from '@/interfaces';
import CircularAnimation from '@/components/blocks/CircularAnimation/CircularAnimation';
import Spacer from '@/components/common/Spacer/Spacer';
import KnowledgeCardsPost from '@/components/blocks/KnowledgeCardsPost/KnowledgeCardsPost';
import Pagination from '@/components/blocks/Pagination/Pagination';

interface ListingNewsProps extends BaseOffsetsUI {
    isPostsLoading: boolean;
    currentPosts: IPostCard[];
    totalPageCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
}

const KnowledgeCards: React.FC<ListingNewsProps> = ({
    topOffset,
    bottomOffset,
    isPostsLoading,
    currentPosts,
    totalPageCount,
    currentPage,
    onPageChange
}) => {
    const { t } = useTranslation('common');

    const onChangePage = async (nextPage: number) => {
        if (isPostsLoading) return;

        onPageChange(nextPage);
    };

    return (
        <Container topOffset={topOffset} bottomOffset={bottomOffset}>
            <Spacer hasSideOffsets bottomOffset={totalPageCount > 1 ? 'none' : 'xxxl'}>
                {!!currentPosts?.length &&
                    currentPosts.map((post, index) => <KnowledgeCardsPost key={post.slug + `-${index}`} {...post} />)}
            </Spacer>

            {isPostsLoading && <CircularAnimation loadingAnimation />}
            {!!currentPosts?.length && totalPageCount > 1 && (
                <Pagination
                    totalPageCount={totalPageCount}
                    currentPage={currentPage}
                    moreBtn={currentPage !== totalPageCount}
                    onChangePage={onChangePage}
                    disbledMoreBtn={isPostsLoading}
                    loadMoreText={t('loadMore')}
                    withoutPaginationPages
                />
            )}
        </Container>
    );
};

export default KnowledgeCards;
