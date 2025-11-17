import Component, { ComponentProps } from '@/base/component';
import { CommonSpoiler } from '@/js/helpers/common-spoiler/common-spoiler';
import { resize } from '@/js/helpers/helpers';
import { Subscription } from 'rxjs';

export default class BuyProducts extends Component<HTMLElement> {
    spoiler: CommonSpoiler | null = null;
    resizeSubscription: Subscription;
    isDesktop?: boolean;

    constructor(element: ComponentProps<HTMLElement>) {
        super(element);

        this.resizeSubscription = resize(
            {
                desktop: this.initDesktop,
                mobile: this.initMobile,
            },
            {
                initial: true,
            },
        );
    }

    private initDesktop = () => {
        if (this.isDesktop === undefined || !this.isDesktop) {
            this.spoiler?.destroy();
        }

        this.spoiler = new CommonSpoiler(
            this.root,
            this.getElement('nav')!,
            this.getElement('links')!,
            this.root!,
            null,
            {
                showOnHover: true,
            },
        );
        this.isDesktop = true;
    };

    private initMobile = () => {
        if (this.isDesktop === undefined || this.isDesktop) {
            this.spoiler?.destroy();
        }
        this.isDesktop = false;

        this.spoiler = new CommonSpoiler(
            this.root,
            this.getElement('nav')!,
            this.getElement('links')!,
            this.getElement('header-wrapper')!,
            null,
            {
                addSpoilerStyles: true,
            },
        );
    };

    destroy() {
        this.resizeSubscription.unsubscribe();
        this.spoiler?.destroy();
    }
}
