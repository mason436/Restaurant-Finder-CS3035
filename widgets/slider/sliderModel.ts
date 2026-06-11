export class SliderModel {
    private _minValue: number;
    private _maxValue: number;
    private _currentValue: number;
    private _state: "idle" | "dragging" | "hover" = "idle";

    constructor(minValue: number, maxValue: number, initialValue: number) {
        this._minValue = minValue;
        this._maxValue = maxValue;
        this._currentValue = Math.max(minValue, Math.min(maxValue, initialValue));
    }

    public get minValue() {
        return this._minValue;
    }

    public set minValue(value: number) {
        this._minValue = value;
        if (this._currentValue < value) {
            this._currentValue = value;
        }
    }

    public get maxValue() {
        return this._maxValue;
    }

    public set maxValue(value: number) {
        this._maxValue = value;
        if (this._currentValue > value) {
            this._currentValue = value;
        }
    }

    public get value() {
        return this._currentValue;
    }

    public set value(value: number) {
        this._currentValue = Math.max(this._minValue, Math.min(this._maxValue, value));
    }

    public get state() {
        return this._state;
    }
    

    public set state(value: "idle" | "dragging" | "hover") {
        this._state = value;
    }

 
    public positionToValue(position: number, width: number): number {
        const ratio = Math.max(0, Math.min (1, position / width));
        return this._minValue + ratio * (this._maxValue - this._minValue);
    }


    public valueToPosition(value: number, width: number): number {
        const ratio = (value - this._minValue) / (this._maxValue - this._minValue);
        return ratio * width;
    }
}

