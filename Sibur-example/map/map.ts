import Component, { ComponentProps } from '@/base/component';
import { modalController } from '@/js/common';
import { loadScript } from '@/js/helpers/helpers';
import { Feature, YMapClusterer } from '@yandex/ymaps3-clusterer';
import type { YMap, BehaviorType, LngLat } from '@yandex/ymaps3-types';
import { YMapLocationRequest } from '@yandex/ymaps3-types';

type MapOptions = {
    /**/
};

type YMapCoords = {
    latitude: number;
    longitude: number;
};

const YMAP_API_URL = 'https://api-maps.yandex.ru/v3/';
const ZOOM_INIT = 4;
const ZOOM_CLICK = 15;
const ZOOM_CLICK_DURATION = 1000;
const ZOOM_CLICK_CLUSTER = 8;
const BEHAVIORS = ['drag', 'pinchZoom', 'scrollZoom'] as BehaviorType[];

export default class Map extends Component<HTMLElement, MapOptions> {
    apiKey?: string;
    yMap?: YMap;
    location?: YMapLocationRequest;
    pin?: HTMLElement;
    clusterer?: YMapClusterer;
    intersectionObserver?: IntersectionObserver;
    currentModal: string | null = null;

    constructor(element: ComponentProps<HTMLElement>) {
        super(element);
        this.apiKey = document.body.dataset.ymapApiKey;

        this.intersectionObserver = new IntersectionObserver(this.intersectionCallback, {
            rootMargin: `${window.innerHeight / 2}px 0px`,
        });
        this.intersectionObserver.observe(this.nRoot);
    }

    initYandexMap = async () => {
        try {
            const apiUrl = new URL(YMAP_API_URL);
            apiUrl.searchParams.set('apikey', this.apiKey!);
            apiUrl.searchParams.set('lang', 'ru_RU');

            await loadScript(apiUrl.href, true);

            await ymaps3.ready;

            const { YMap, YMapDefaultSchemeLayer, YMapDefaultFeaturesLayer } = ymaps3;
            const { clusterByGrid, YMapClusterer } = await import('@yandex/ymaps3-clusterer');

            const pinsData = this.getElements('pin').map((pin) => {
                const pinData = JSON.parse(pin.dataset.pinCoords!);
                return {
                    coords: pinData.coords,
                    modal: pinData.modal,
                };
            });

            const { coords } = pinsData[0];
            const { latitude, longitude } = coords;

            this.location = {
                center: [longitude, latitude],
                zoom: ZOOM_INIT,
            };

            const features = pinsData.map((item) => ({
                type: 'Feature' as const,
                id: Math.random().toString(),
                geometry: {
                    type: 'Point' as const,
                    coordinates: [item.coords.longitude, item.coords.latitude] as LngLat,
                },
                modal: item.modal || null,
            }));

            this.clusterer = new YMapClusterer({
                cluster: (coordinates, features) =>
                    new ymaps3.YMapMarker(
                        {
                            coordinates,
                            onClick: () => {
                                this.onClusterClick(coordinates);
                            },
                        },
                        this.generatePin(features.length)
                    ),
                marker: (feature) =>
                    new ymaps3.YMapMarker(
                        {
                            coordinates: feature.geometry.coordinates,
                            onClick: () => this.onPinClick(feature),
                        },
                        this.generatePin()
                    ),
                method: clusterByGrid({ gridSize: 80 }),
                features: features,
            });

            this.yMap = new YMap(this.getElement('yandex-map')!, { location: this.location, behaviors: BEHAVIORS }, [
                new YMapDefaultSchemeLayer({}),
                new YMapDefaultFeaturesLayer({}),
                this.clusterer,
            ]);
        } catch (e) {
            console.error('Yandex maps is not loaded', e);
        }
    };

    intersectionCallback = async (entries: IntersectionObserverEntry[]) => {
        entries.forEach(({ isIntersecting }) => {
            if (isIntersecting) {
                this.initYandexMap();
                this.intersectionObserver?.disconnect();
            }
        });
    };

    generatePin = (length?: number) => {
        const pin = document.createElement('div');
        pin.classList.add('map__pin');
        pin.innerHTML = this.getPinInnerHtml(length);

        return pin;
    };

    getPinInnerHtml = (length?: number) => `
        <div class= "map__pin-round ${length ? '_with-length' : ''}">
            ${length ? `<div class="text-caps map__pin-text">${length}</div>` : ''}
        </div>
    `;

    onClusterClick = (coordinates: LngLat) => {
        this.yMap?.setLocation({ center: coordinates, zoom: ZOOM_CLICK_CLUSTER, duration: ZOOM_CLICK_DURATION });
    };

    onPinClick = (feature: Feature & { modal?: string }) => {
        if (this.currentModal) {
            modalController.hideModal(this.currentModal);
        }

        if (feature.modal) {
            modalController.openModal(feature.modal);
            this.currentModal = feature.modal;
        }

        this.yMap?.setLocation({
            center: feature.geometry.coordinates,
            zoom: ZOOM_CLICK,
            duration: ZOOM_CLICK_DURATION,
        });
    };

    destroy() {
        this.yMap?.destroy();
        this.intersectionObserver?.disconnect();
    }
}
