import { GetStaticProps, InferGetStaticPropsType } from 'next';
import React from 'react';
import Layout from '@/components/common/Layout/Layout';
import { BasePageProps } from '@/interfaces';
import { getLocationPage, getMetaInfo } from '@/lib/api';
import Lead from '@/components/blocks/Lead/Lead';
import Location from '@/components/sections/Location/Location';
import Infrastructure from '@/components/sections/Infrastructure/Infrastructure';
import Map from '@/components/sections/Map/Map';
import Information from '@/components/blocks/Information/Information';
import ImageSlider from '@/components/blocks/ImageSlider/ImageSlider';
import Apartments from '@/components/sections/Apartments/Apartments';
import BgWrapper from '@/components/ui/BgWrapper/BgWrapper';
import AboutSlider from '@/components/blocks/AboutSlider/AboutSlider';
import AboutContainer from '@/components/ui/AboutContainer/AboutContainer';
import AdvantagesWithNav from '@/components/sections/AdvantagesWithNav/AdvantagesWithNav';

interface LocationProps extends BasePageProps {}

const LocationPage: React.FC<LocationProps> = (props: InferGetStaticPropsType<typeof getStaticProps>) => {
    return (
        <Layout meta={props.meta} header={props.header} footer={props.footer}>
            {props.page.lead && <Lead {...props.page.lead} isBlueFavoritesButton />}
            {props.page.about &&
                <AboutContainer>
                    <AboutSlider {...props.page.about} />
                </AboutContainer>
            }
            {props.page.map && <Map {...props.page.map} />}
            {props.page.infoGoal && <Information {...props.page.infoGoal} background='bg' direction='ltr' />}
            {props.page.infrastructureSubway && <Infrastructure {...props.page.infrastructureSubway} />}
            {props.page.chooseInfrastructure && <ImageSlider {...props.page.chooseInfrastructure} />}
            {props.page.advantagesEducation &&
                <AdvantagesWithNav {...props.page.advantagesEducation} textWithoutBorder isBlueFavoritesButton withBlueNavButton />
            }
            {props.page.apartments &&
                <BgWrapper gradientName={'grBgBlue'}>
                    <Apartments {...props.page.apartments} />
                </BgWrapper>
            }
            {props.page.infoTravel &&
                <Information {...props.page.infoTravel} background="white" direction="rtl" />
            }
            {props.page.location && <Location {...props.page.location} withoutOverlayNextBlock />}
            {props.page.infrastructureShop && <Infrastructure {...props.page.infrastructureShop} />}
        </Layout>
    );
};

export const getStaticProps: GetStaticProps = async () => {
    const data = await getLocationPage();
    const { title, description } = await getMetaInfo('location');

    return {
        props: {
            meta: {
                title,
                description
            },
            header: data.header,
            footer: data.footer,
            initialReduxState: {},
            page: data
        },
        revalidate: 60
    };
};

export default LocationPage;
