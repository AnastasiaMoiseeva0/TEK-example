import dynamic from 'next/dynamic';
import React from 'react';

//
const PrimaryCardsSliderSection = dynamic(
    () => import('../../components-new/sections/PrimaryCardsSliderSection/PrimaryCardsSliderSection')
);
//

type GetComponentList = (components: servicePageBlocks, breadcrumbs: IBreadcrumbs, guaranteeLandingId?: string) => { [key: string]: ReactNode };

export const getServicesComponent: GetComponentList = (components, breadcrumbs, guaranteeLandingId) => {
    return {
        breadcrumbs: breadcrumbs && <Breadcrumbs key={breadcrumbs.id} {...breadcrumbs} />,

        leadText: components?.leadText && (
            <LeadText
                key={components.leadText.id}
                {...{ ...components.leadText, breadcrumbs }}
                lineBottom={components.leadText?.lineBottom}
                topOffset="m"
            />
        ),

        leadImage: components?.leadImage && (
            <Spacer tag={'section'} topOffset={'xl'} bottomOffset={'main'}>
                <LeadInner key={components.leadImage.id} {...components.leadImage} />
            </Spacer>
        ),

        benefits: components?.benefits && (
            <ServiceBenefits key={components?.benefits.id} {...components.benefits} topOffset="main" bottomOffset="main" />
        ),

        primaryCardsSlider: components?.primaryCardsSlider && (
            <PrimaryCardsSliderSection
                key={components.primaryCardsSlider.id}
                {...components.primaryCardsSlider}
                topOffset="main"
                bottomOffset="main"
                maxWidth896={true}
            />
        ),

        tariffTable: components?.tariffTable && (
            <TariffsTable key={components.tariffTable.id} {...components.tariffTable} topOffset="main" bottomOffset="main" />
        ),

        bannersComposition: components?.bannersComposition && (
            <BannersComposition
                key={components.bannersComposition.id}
                {...components.bannersComposition}
                topOffset="main"
                bottomOffset="main"
            />
        ),

        guaranteeForm: components?.guaranteeForm && (
            <GuaranteeForm
                key={components.guaranteeForm.id}
                {...components.guaranteeForm}
                landing_id={components.guaranteeForm.landing_id || guaranteeLandingId}
                outsideTOffset="main"
                outsideBOffset="main"
            />
        ),

        supportSection: components?.supportSection && (
            <SupportSection key={components.supportSection.id} {...components.supportSection} topOffset="main" bottomOffset="main" />
        ),

        indicators: components?.indicators && (
            <IndicatorsCardsInner
                key={components.indicators.id}
                {...components.indicators}
                topOffset="main"
                bottomOffset="main"
            />
        ),

        servicesCardsInner: components?.servicesCardsInner && (
            <ServicesCardsInner
                key={components.servicesCardsInner.id}
                {...components.servicesCardsInner}
                topOffset="main"
                bottomOffset="main"
            />
        ),

        guarantee: components?.guarantee && (
            <CardSet
                key={components.guarantee.id}
                {...components.guarantee}
                topOffset="main"
                bottomOffset="main"
                isAlwaysSlider
                hasSideOffsets
            />
        ),

        guaranteeCalculator: components?.guaranteeCalculator && (
            <GuaranteeCalculator
                key={components.guaranteeCalculator.id}
                {...components.guaranteeCalculator}
                topOffset="main"
                bottomOffset="main"
            />
        ),

        bannerSlider: components?.bannerSlider && (
            <BannerSlider
                key={components.bannerSlider.id}
                content={{ items: components.bannerSlider }}
                topOffset="xxl"
                bottomOffset="xxl"
                samplesName="bannerSlider"
            />
        ),

        questionAndAnswer: components?.questionAndAnswer && (
            <QuestionAndAnswer
                title={components.questionAndAnswer?.title}
                spoilers={components.questionAndAnswer.questions}
                topOffset="main"
                bottomOffset="main"
            />
        ),

        serviceBenefits: components?.serviceBenefits && (
            <ServiceBenefits key={components.serviceBenefits.id} {...components.serviceBenefits} topOffset="xxxl" bottomOffset="xxxl" />
        ),

        tileCards: components?.tileCards && (
            <TileCards key={components.tileCards.id} {...components.tileCards} topOffset="main" bottomOffset="main" />
        ),

        bannerText: components?.bannerText && (
            <BannerText
                key={components.bannerText.id}
                {...components.bannerText}
                twoColumns
                topOffset="main"
                bottomOffset="main"
                generalFont={components.bannerText?.generalFont}
            />
        ),

        textWithImage: components?.textWithImage && (
            <TextWithImage
                key={components.textWithImage.id}
                {...components.textWithImage}
                metrika={() => sendMetrik('services-block-interaction', 'services', { 'click-block': 'Оставить заявку' })}
                topOffset="main"
                bottomOffset="main"
            />
        ),

        roamingBlock: components?.roamingBlock && (
            <RoamingBlock
                key={components.roamingBlock.id}
                {...components.roamingBlock}
            />
        ),

        infoCards: components?.infoCards && (
            <InfoList
                key={components.infoCards.id}
                title={components.infoCards.cards.sideCard?.title}
                text={components.infoCards.cards.sideCard?.text}
                items={components.infoCards.cards.cards}
                links={components.infoCards.cards.sideCard?.links}
                image={components.infoCards.cards.sideCard?.picture?.sources[0]?.src}
                topOffset="main"
                bottomOffset="main"
            />
        ),

        numberedList: components?.numberedList && (
            <NumberedList key={components.numberedList.id} {...components.numberedList} topOffset="main" bottomOffset="main" />
        ),

        message: components?.message && <Message key={components.message.id} {...components.message} />,

        program: components?.program && (
            <Program
                key={components.program.id}
                {...components.program}
                bottomOffset="main"
            />
        ),

        tariff: components?.tariff && (
            <ServiceTariffSlider
                key={components.tariff.id}
                wrapper={components.tariff.wrapper}
                content={{ tariffs: components.tariff.tariffs }}
                topOffset={'main'}
                bottomOffset={'main'}
            />
        ),

        capabilities: components?.capabilities && (
            <CardSet
                key={components.capabilities.id}
                {...components.capabilities}
                topOffset="main"
                bottomOffset="main"
                isAlwaysSlider
                hasSideOffsets
            />
        ),

        infoList: components?.infoList && (
            <InfoList
                key={components.infoList.id}
                {...components.infoList}
                topOffset="main"
                bottomOffset="main"
            />
        ),

        stepsStatic: components?.stepsStatic && (
            <StepsStatic
                key={components.stepsStatic.id}
                id={components.stepsStatic.idAnchor}
                {...components.stepsStatic}
                topOffset="main"
                bottomOffset="main"
            />
        ),

        benefitsCards: components?.benefitsCards && (
            <BenefitsCards key={components.benefitsCards.id} {...components.benefitsCards} topOffset="main" bottomOffset="main" />
        ),

        blockWithTable: components?.blockWithTable && (
            <BlockWithTable key={components.blockWithTable.id} {...components.blockWithTable} topOffset="main" bottomOffset="main">
                <List key={components.list!.id} {...components.list} />
            </BlockWithTable>
        ),

        educationLectors: components?.educationLectors && (
            <EducationLectorsColumn
                key={components.educationLectors.id}
                content={{
                    title: components.educationLectors.title,
                    ...components.educationLectors
                }}
            />
        ),

        lectors: components?.lectors && (
            <EducationLectorsColumn
                key={components.lectors.id}
                content={{
                    title: components.lectors.title,
                    ...components.lectors
                }}
            />
        ),

        tags: components?.tags && <Tags key={components.tags.id} {...components.tags} />,

        customersSliderInner: components?.customersSliderInner && (
            <CustomersSliderInner
                key={components.customersSliderInner.id}
                content={components.customersSliderInner}
                topOffset="main"
                bottomOffset="main"
            />
        ),

        customersSliderInnerWithNote: components?.customersSliderInnerWithNote && (
            <CustomersSliderInner
                key={components.customersSliderInnerWithNote.id}
                content={components.customersSliderInnerWithNote}
                topOffset="main"
                bottomOffset="main"
            />
        ),

        proceduresList: components?.proceduresList && <ProceduresList key={components.proceduresList.id} {...components.proceduresList} />,

        stepsTabs: components?.stepsTabs && components.stepsTabs?.tabsHeader && (
            <WithTabs
                isNumbered
                topOffset="main"
                bottomOffset="main"
                tabs={components.stepsTabs.tabsHeader}
                title={components.stepsTabs?.title}
                description={components.stepsTabs?.tabsHeader}
                content={components.stepsTabs?.tabsHeader?.map((index: string) => (
                    <ProceduresList topOffset={'none'} key={index} videoCard={components.stepsTabs?.videoCard} />
                ))}
            />
        ),

        socialNetworks: components?.socialNetworks && (
            <SocialNetworks key={components.socialNetworks.id} {...components.socialNetworks} topOffset="main" bottomOffset="main" />
        ),

        bannerTextWithStepList: components?.bannerTextWithStepList && (
            <BannerTextWithStepList
                key={components.bannerTextWithStepList.id}
                {...components.bannerTextWithStepList}
                topOffset="main"
                bottomOffset="main"
            />
        ),

        bannerTextWithStepListAndImage: components?.bannerTextWithStepListAndImage && (
            <BannerTextWithStepList
                key={components.bannerTextWithStepListAndImage.id}
                {...components.bannerTextWithStepListAndImage}
                topOffset="main"
                bottomOffset="main"
            />
        ),

        infoCardsWithLinks: components?.infoCardsWithLinks && (
            <InfoCardsWithLinks
                key={components.infoCardsWithLinks.id}
                {...components.infoCardsWithLinks}
                bottomOffset="main"
                bgOn={true}
                cardsInColumn={true}
            />
        ),

        cardsInRow: components?.cardsInRow && (
            <CardsInRow key={components.cardsInRow.id} {...components.cardsInRow} topOffset="xxl" bottomOffset="xxl" />
        ),

        list: components?.list && (
            <BlockWithTable key={components.list.id} title={components.list.title} topOffset="main" bottomOffset="main">
                <List columnsCount={1} items={components.list.items} />
            </BlockWithTable>
        ),

        documents: components?.documents && (
            <Documents documents={components.documents} topOffset="none" bottomOffset="none" bg="white" grid />
        ),

        bannerText3: components?.bannerText3 && (
            <Spacer bottomOffset="xxxl">
                <BannerText clamp={0} color="white" generalFont={components.bannerText3?.generalFont} {...components?.bannerText3} />
            </Spacer>
        ),

        roaming: components?.roaming && <RoamingBlock {...components?.roaming} outsideTOffset="xxxl" sideOffset={true} bgOn={true} />,

        blockTable: components?.blockTable && (
            <>
                <LeadText
                    key={components.blockTable.id}
                    title={components.blockTable.title}
                    description={components.blockTable.description}
                    topOffset="main"
                    titleIsH2
                />
                <BlockWithTable key={components.blockTable.id} topOffset="main" bottomOffset="main">
                    <TableTwoColumns titlesName={components.blockTable.titlesName} values={components.blockTable.values}></TableTwoColumns>
                </BlockWithTable>
            </>
        ),

        bannerSliderAndPrimaryCardsSlider: components?.bannerSliderAndPrimaryCardsSlider && (
            <>
                {components.bannerSliderAndPrimaryCardsSlider.bannerSlider && (
                    <BannerSlider
                        content={{ items: components.bannerSliderAndPrimaryCardsSlider.bannerSlider }}
                        topOffset="xxl"
                        bottomOffset="none"
                    />
                )}
                {components.bannerSliderAndPrimaryCardsSlider.primaryCardsSlider && (
                    <PrimaryCardsSliderSection
                        {...components.bannerSliderAndPrimaryCardsSlider.primaryCardsSlider}
                        topOffset="none"
                        bottomOffset="main"
                    />
                )}
            </>
        ),

        cardSet: components?.cardSet && (
            <CardSet
                key={components.cardSet.id}
                {...components.cardSet}
                topOffset="main"
                bottomOffset="main"
                hasSideOffsets
                isAlwaysSlider
                countSlides={components.cardSet.cards.length}
            />
        ),

        bannerTextWithTable: components?.bannerTextWithTable && (
            <BannerTextWithTable
                key={components.bannerTextWithTable.id}
                {...components.bannerTextWithTable}
                topOffset="main"
                bottomOffset="main"
            />
        )

    };
};

type GetComponentsList = (components: servicePageBlocks[], breadcrumbs: IBreadcrumbs, serviceTheme: IServiceTheme, guaranteeLandingId?: string) => ReactNode[];

export const getServicesComponents: GetComponentsList = (components: servicePageBlocks[], breadcrumbs, guaranteeLandingId) => {
    return components.map((component) => {
        const nodesMap = getServicesComponent(component, breadcrumbs, guaranteeLandingId);

        return (
            component &&
            isPlainObject(component) &&
            Object.keys(component).map((key) => {
                return <React.Fragment key={key}>{nodesMap[key]}</React.Fragment>;
            })
        );
    });
};
