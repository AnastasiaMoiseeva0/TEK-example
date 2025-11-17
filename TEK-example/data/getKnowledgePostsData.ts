import { getContentPrivateApi } from '@/lib/api';
import { ParsedUrlQuery } from 'querystring';

export const getKnowledgePostsData = async (locale: string, query: ParsedUrlQuery, limit = '9') => {
    const postsPromise = getContentPrivateApi('/posts', {
        params: {
            locale: `${locale}`,
            count: limit,
            search: query.search,
            ...(query.search || query.tags
                ? {}
                : {
                      'with-sliders': true
                  })
        }
    });

    let posts = null;
    let start = null;
    let best = null;

    let postsTotalPages = 0;
    let postsTotal = 0;

    try {
        const { data } = await postsPromise;

        if (!!data?.items?.length) {
            posts = data.items;
            postsTotalPages = data.meta.last_page;
            postsTotal = data.meta.total;
        }

        if (!!data?.best?.length) {
            best = data.best;
        }

        if (!!data?.start?.length) {
            start = data.start;
        }
    } catch (error) {
        console.error(error);
    }

    return { posts, best, start, postsTotalPages, postsTotal };
};
