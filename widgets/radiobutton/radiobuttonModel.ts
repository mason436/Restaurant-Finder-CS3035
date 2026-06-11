export class RadioButtonModel {
    private _state: "idle" | "click-started" | "hover" = "idle";
    private _checkedValue: boolean = false;
    
    constructor(isChecked: boolean = false) {
        this._checkedValue = isChecked;
    }

    public get checked() {
        return this._checkedValue;
    }

    public set checked(value: boolean) {
        this._checkedValue = value;
    }

    public get state() {
        return this._state;
    }
    
    public set state(value: "idle" | "click-started" | "hover") {
        this._state = value;
    }
}