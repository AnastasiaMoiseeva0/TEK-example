import React, { useEffect, useRef, useState } from 'react';
import { Container, SearchBlock } from './Search.styled';
import SearchInput from '@/components/blocks/SearchInput/SearchInput';
import { useForm } from 'react-hook-form';
import { IPost, IPostCard } from '@/interfaces';
import { useFetching } from '@/hooks/useFetching';
import { useRouter } from 'next/router';
import { getContentFetch } from '@/lib/api';
import useDebounce from '@/hooks/useDebounce';
import { Offsets } from '@/style/variables';

interface IFetch {
    items: IPost[];
    meta: {
        current_page: number;
        last_page: number;
    };
    total?: number;
    offset?: number;
    limit?: number;
    lector?: string | number;
}

interface SearchProps {
    title?: string;
    searchInput: {
        placeholder: string;
        submitText: string;
    };
    posts: IPostCard[];
    bottomOffset?: Offsets;
}

const DropdownSearch: React.FC<SearchProps> = ({ posts, searchInput, bottomOffset }) => {
    const { register, control, watch } = useForm();

    const fields = useDebounce(watch(), 500);
    const router = useRouter();

    const [searchItems, setSearchItems] = useState<string[]>(posts?.map((post) => post.title) || []);
    const [lastSearchValue, setLastSearchValue] = useState<string>('');

    const isInitialRender = useRef<boolean>(true);

    const [postsFetching, isPostsLoading] = useFetching(async (params: string) => {
        const posts = (
            await getContentFetch('/knowledge-bases', {
                search: params,
                locale: router.locale,
                count: '9'
            })
        ).data as unknown as IFetch;

        if (posts?.items) {
            const newData = posts.items.map((post) => post.title);
            setSearchItems(newData);

            return;
        }

        setSearchItems([]);
    });

    useEffect(() => {
        if (fields.search === lastSearchValue) {
            return;
        }

        setLastSearchValue(fields.search);

        if (!isInitialRender.current) {
            postsFetching(fields.search);
        }

        if (isInitialRender.current && fields.search !== undefined) {
            isInitialRender.current = false;

            return;
        }
    }, [fields]);

    useEffect(() => {
        if (router.isReady) {
            control.setValue('search', router.query?.search);
        }
    }, [router.isReady]);

    function updateQuery() {
        router.push(
            {
                query: {
                    ...(control.getValues()?.search ? { search: control.getValues()?.search } : {})
                }
            },
            undefined,
            {
                scroll: false,
                shallow: true
            }
        );
    }

    return (
        <Container
            bottomOffset={bottomOffset}
            onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
                updateQuery();
            }}
        >
            <SearchBlock>
                <SearchInput
                    ref={register}
                    {...searchInput}
                    clearValue={() => {
                        control.setValue('search', '', { shouldDirty: true });
                        updateQuery();
                    }}
                    selectValue={({ name }) => {
                        control.setValue('search', name, { shouldDirty: true });
                        updateQuery();
                    }}
                    searchParam="search"
                    btnAlwaysActive
                    reduxSelector={{ extraFilters: router.query }}
                    dropdown={searchItems}
                    dropdownLoading={isPostsLoading}
                ></SearchInput>
            </SearchBlock>
        </Container>
    );
};

export default DropdownSearch;
