import { GetStaticProps, InferGetStaticPropsType } from 'next';
import React from 'react';
import { BasePageProps } from '@/interfaces';
import Layout from '@/components/common/Layout/Layout';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import LeadText from '@/components/blocks/LeadText/LeadText';
import KnowledgeCardsContainer from '@/components/blocks/KnowledgeCardsContainer/KnowledgeCardsContainer';
import DropdownSearch from '@/components/blocks/Search/DropdownSearch';
import { getKnowledgeBasesTags } from '@/helpers/data/getKnowledgeBasesTags';
import { getKnowledgePostsData } from '@/helpers/data/getKnowledgePostsData';
import { useRouter } from 'next/router';

interface KnowledgeProps extends BasePageProps {
    /* Page props */
    shouldShowDropdownSearch?: boolean;
}

const Knowledge: React.FC<KnowledgeProps & InferGetStaticPropsType<typeof getStaticProps>> = ({
    meta,
    tags,
    posts,
    best,
    start,
    postsTotal,
    postsTotalPages
}) => {
    const { t } = useTranslation('knowledge');
    const { query } = useRouter();

    const shouldShowDropdownSearch = !query.tags || (query.tags && query.tags === 'all');

    return (
        <Layout meta={meta}>
            <LeadText
                topOffset="m"
                withoutBottom={!shouldShowDropdownSearch}
                {...t(shouldShowDropdownSearch ? 'leadText' : 'leadTextWithoutSearch', { returnObjects: true })}
            />
            {shouldShowDropdownSearch && <DropdownSearch {...t('search', { returnObjects: true })} posts={posts} />}
            <KnowledgeCardsContainer
                {...t('leadText2', { returnObjects: true })}
                posts={posts}
                postsTotalPages={postsTotalPages}
                bestPosts={best}
                startPosts={start}
                totalPosts={postsTotal}
                errMessage={'err'}
                filters={tags}
                bgColor={'Bg-Light'}
            />
        </Layout>
    );
};

export const getStaticProps: GetStaticProps = async ({ locale = 'ru' }) => {
    const { tags } = await getKnowledgeBasesTags(locale);
    const { posts, best, start, postsTotal, postsTotalPages } = await getKnowledgePostsData(locale, {}, '9');

    return {
        props: {
            meta: {
                title: locale === 'ru' ? 'заголовок' : 'title',
                description:
                    locale === 'ru'
                        ? 'описание'
                        : 'description',
                keywords: 'keywords'
            },
            tags,
            posts,
            postsTotalPages,
            postsTotal,
            best,
            start,
            ...(await serverSideTranslations(locale, ['common', 'knowledge']))
        },
        revalidate: 300
    };
};

export default Knowledge;
