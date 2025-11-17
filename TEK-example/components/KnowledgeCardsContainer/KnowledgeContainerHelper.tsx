import { getSrc } from '@/helpers';
import { IPostCard } from '@/interfaces';

export const updateDataKnowledgePosts = (data: any[], path: string): IPostCard[] => {
    return (
        data?.map((item: any) => ({
            slug: item.slug,
            title: item.title,
            date: item.date,
            image: 'backgroundImage' in item ? getSrc(item?.backgroundImage) : undefined,
            bgColor: item.backgroundColor,
            link: {
                text: '',
                href: `${path}/${item.slug}`
            },
            linkMore: false,
            fullWidthTitle: true,
            dateColor: item.image && item.is_dark_image ? 'white' : 'black',
            textColor: item.image && item.is_dark_image ? 'white' : 'black',
            tags: item.tags,
            lector: item.lector,
            lectorImage: getSrc(item.lector?.image),
            city: item.city
        })) || []
    );
};
