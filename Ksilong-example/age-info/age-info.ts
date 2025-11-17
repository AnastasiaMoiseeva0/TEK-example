import Component, { ComponentProps } from '@/base/component';

type AgeInfoOptions = Record<string, any>;

export default class AgeInfo extends Component<HTMLElement, AgeInfoOptions> {
    constructor(element: ComponentProps<HTMLElement>) {
        super(element);
    }

    destroy() {}
}
