import { RadioButton } from "./radiobutton";
export class RadioButtonGroup {
    private _radioButtons: RadioButton[] = [];

    public addRadioButton(radioButton: RadioButton): void {
        if (!this._radioButtons.includes(radioButton)) {
            this._radioButtons.push(radioButton);
            radioButton.group = this;
        }
    }
    public removeRadioButton(radioButton: RadioButton): void {
        const index = this._radioButtons.indexOf(radioButton);
        if (index > -1) {
            this._radioButtons.splice(index, 1);
            radioButton.group = null;
        }
    }

    public selectRadioButton(selectedButton: RadioButton): void {
        this._radioButtons.forEach((button) => {
        if (button !== selectedButton) {
            button.checked = false;
        }
        });
    }

    public getSelected(): RadioButton | null {
        return this._radioButtons.find((button) => button.checked) || null;
    }

    public getRadioButtons(): RadioButton[] {
        return [...this._radioButtons];
    }
}

