import Component, { ComponentProps } from '@/base/component';
import BaseInput from '@/js/base/input';
import { Subscription, fromEvent } from 'rxjs';
import Hint from '../hint/hint';
import { emit, getComponent, listen, unlisten } from '@/js/helpers/helpers';
import Input from '../input/input';
import OnlyScroll from 'only-scrollbar';

const SELECT_HINT_LIFETIME = 2500;

type SelectOptions = {
    /**/
};

export default class Select extends Component<HTMLElement, SelectOptions> {
    static readonly classes = {
        selectOpened: 'select_opened',
        dropDownActive: 'spoiler-button_active',
        selectItemActive: 'select__list-item_active',
    };

    name?: string;
    value: string | null;
    required = true;
    defaultRequired: boolean;
    isValid = false;
    body: HTMLElement;
    selectList: HTMLElement | null;
    selectOptions: HTMLElement[] | null;
    initialDropTitle = '';
    dropTitle: HTMLElement;
    dropDown: HTMLElement | null;
    clickSubscription: Subscription;
    public hint: Hint;
    hasBond: boolean;
    bindId?: string;
    instanceTextInput?: Input;
    baseFormInputs: Input[];
    isShown?: boolean;
    applyButton: HTMLElement | null;
    onlyScroll: OnlyScroll;
    showedNestedInputHint: boolean;
    showedNestedInputHintTimeout: number;
    searchInput?: HTMLInputElement | null;
    searchInputLabel?: HTMLInputElement | null;
    stub?: HTMLInputElement | null;
    redirectId?: string | null;

    constructor(element: ComponentProps<HTMLElement>, formInputs: Input[] = []) {
        super(element);

        this.baseFormInputs = formInputs;
        this.defaultRequired = this.required;
        this.dropTitle = this.getElement('drop-title')!;
        this.initialDropTitle = this.dropTitle.textContent!;
        this.dropDown = this.getElement('drop-icon');
        this.body = this.getElement('body')!;
        this.selectList = this.getElement('list');
        this.selectOptions = this.getElements('list-item');
        this.applyButton = this.getElement('user-input_button');
        this.clickSubscription = fromEvent(document, 'click').subscribe(this.onClick);
        this.name = this.nRoot.dataset.name;
        this.value = null;
        this.hasBond = this.nRoot.hasAttribute('data-has-bond');
        this.bindId = this.nRoot.dataset.bindId;
        const disabled = !!this.bindId;
        const textInput = this.getElement('user-input');
        this.instanceTextInput = this.baseFormInputs.find((input) => {
            return input.nRoot === textInput;
        });
        this.instanceTextInput?.input.addEventListener('input', this.onTextInputChange);
        this.searchInputLabel = this.getElement('search-input');
        this.searchInput = this.searchInputLabel?.querySelector('input');
        this.stub = this.getElement('stub');
        this.searchInput?.addEventListener('input', () => this.onSearchInputFilter());
        listen('select:invalidInput', this.showInputHint, this.nRoot);
        this.onlyScroll = new OnlyScroll(this.selectList);

        const hint = getComponent('hint', this.nRoot);
        if (hint?.component) {
            this.hint = new Hint(hint);
        }

        if (disabled) {
            this.hide();
            this.required = false;
            this.setValid();
        } else {
            this.setInvalid(Input.errorMessages.required);
        }
    }

    onTextInputChange = () => {
        this.instanceTextInput!.required = true;
        this.required = false;
        this.setValid();

        this.clear(this.instanceTextInput!.input.getAttribute('placeholder')!);

        if (this.instanceTextInput!.input.value.length) {
            this.applyButton?.removeAttribute('disabled');
            this.showedNestedInputHint = false;
            clearTimeout(this.showedNestedInputHintTimeout);
        } else {
            this.applyButton?.setAttribute('disabled', 'disabled');
        }
    };

    onSearchInputFilter = () => {
        const searchValue = this.searchInput?.value?.toLowerCase() || '';
        let hasVisibleItems = false;

        this.selectOptions?.forEach((item) => {
            const itemText = item.textContent?.toLowerCase();
            const isVisible = itemText && itemText.includes(searchValue);

            item.style.display = isVisible ? '' : 'none';
            hasVisibleItems = hasVisibleItems || !!isVisible;
        });

        this.toggleStubVisibility(hasVisibleItems);
    };

    toggleStubVisibility = (hasVisibleItems: boolean) => {
        if (this.stub) {
            this.stub.style.display = hasVisibleItems ? 'none' : 'flex';
        }
    };

    show = () => {
        this.nRoot.style.display = '';
        this.isShown = true;
    };

    hide = () => {
        this.nRoot.style.display = 'none';
        this.isShown = false;
    };

    onClick = (e: any) => {
        const target = e.target;
        const closestBtn = target?.closest('button');
        const isOpened = this.nRoot.classList.contains(Select.classes.selectOpened);

        if (target && this.nRoot.contains(target)) {
            e.preventDefault();
            if (closestBtn) {
                if (closestBtn.dataset.optionId) {
                    this.value = target.dataset.optionId;
                    this.redirectId = target.dataset.redirectId;
                    this.setValid();
                    this.dropTitle.textContent = target.textContent;
                    this.resetActive();
                    target.parentElement.classList.toggle(Select.classes.selectItemActive);
                    this.closeDropdown();
                    emit('form:validateFields', this, this.nRoot, true);

                    if (this.instanceTextInput) {
                        this.instanceTextInput.required = false;
                        this.instanceTextInput.clear();
                        this.applyButton?.setAttribute('disabled', 'disabled');
                    }

                    if (this.hasBond) {
                        emit(
                            'form:checkBindElements',
                            { value: this.value, redirectId: this.redirectId },
                            this.nRoot,
                            true
                        );
                    }

                    return;
                }
                isOpened ? this.closeDropdown() : this.openDropdown();
            }
        } else if (!this.showedNestedInputHint) {
            this.closeDropdown();
        }
    };

    showInputHint = () => {
        this.showedNestedInputHint = true;
        this.openDropdown();

        clearTimeout(this.showedNestedInputHintTimeout);
        this.showedNestedInputHintTimeout = window.setTimeout(() => {
            this.showedNestedInputHint = false;
        }, SELECT_HINT_LIFETIME);
    };

    openDropdown = () => {
        let inputHeight = 0;

        this.nRoot.classList.add(Select.classes.selectOpened);
        this.dropDown?.classList.add(Select.classes.dropDownActive);

        if (this.searchInputLabel) {
            const style = window.getComputedStyle(this.searchInputLabel);

            inputHeight += this.searchInputLabel.offsetHeight;
            inputHeight += parseInt(style.getPropertyValue('margin-top'));
            inputHeight += parseInt(style.getPropertyValue('margin-bottom'));
        }

        this.body && (this.body.style.height = `${this.selectList && this.selectList?.scrollHeight + inputHeight}px`);
    };

    resetActive() {
        this.selectOptions?.forEach((option) => option.classList.remove(Select.classes.selectItemActive));
    }

    closeDropdown = () => {
        this.nRoot.classList.remove(Select.classes.selectOpened);
        this.dropDown?.classList.remove(Select.classes.dropDownActive);
        this.body && (this.body.style.height = '0px');
        if (this.searchInput) {
            this.searchInput.value = '';
            this.onSearchInputFilter();
        }
    };

    public clear(customTitle = ''): void {
        this.nRoot.classList.remove(...Object.values(BaseInput.classNames));
        this.value = null;

        if (!customTitle) {
            this.dropTitle && (this.dropTitle.textContent = this.initialDropTitle);
        } else {
            this.dropTitle && (this.dropTitle.textContent = customTitle);
        }

        this.resetActive();

        if (!customTitle) {
            this.closeDropdown();
        }

        this.isValid = !this.required;
    }

    setValid = () => {
        this.hint?.hide();
        this.hint?.resetText();
        this.isValid = true;
        this.nRoot.classList.add(BaseInput.classNames.valid);
    };

    setInvalid = (errorText: string) => {
        this.hint?.updateText(errorText);
        this.hint?.hideWithTimeout(SELECT_HINT_LIFETIME);
        this.isValid = false;
        this.nRoot.classList.remove(BaseInput.classNames.valid);
    };

    public showErrorHint = () => {
        this.hint?.show();
    };

    destroy() {
        this.clickSubscription.unsubscribe();
        this.baseFormInputs = [];
        this.instanceTextInput?.input.removeEventListener('input', this.onTextInputChange);
        this.searchInput?.removeEventListener('input', () => this.onSearchInputFilter());
        this.onlyScroll.destroy();
        unlisten('select:invalidInput', this.showInputHint, this.nRoot);
    }
}
