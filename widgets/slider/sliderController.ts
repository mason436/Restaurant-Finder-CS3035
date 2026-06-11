import { SKEvent, SKMouseEvent } from "../../simplekit/src/imperative-mode";
import { SliderModel } from "./sliderModel";
import { Slider } from "./slider";

export class SliderController {
    private _slider: Slider;
    private _model: SliderModel;

    public eventHandlers: Array<(e: SKEvent, slider: Slider, model: SliderModel) => void > = [];

    constructor(slider: Slider, model: SliderModel) {
        this._slider = slider;
        this._model = model;
    }

    handleMouseEvent(me: SKMouseEvent) {
        const x = me.x - this._slider.absoluteX;
        const y = me.y - this._slider.absoluteY;

        switch (me.type) {
        case "mousedown":
            const thumbX = this._model.valueToPosition(this._model.value, this._slider.width);
            const thumbRadius = 8;
            const distance = Math.sqrt(Math.pow(x - thumbX, 2) + Math.pow(y - this._slider.height / 2, 2));

            if (distance <= thumbRadius + 5) {
                this._model.state = "dragging";
                return true;
            } 
            else if (x >= 0 && x <= this._slider.width && y >= 0 && y <= this._slider.height) {
                const newValue = this._model.positionToValue(x, this._slider.width);
                this._model.value = newValue;
                this._model.state = "dragging";
                if (this._slider.sendEvent({ source: this, timeStamp: me.timeStamp,type: "action",} as SKEvent)){
                    return true;
                }
            }
            break;

        case "drag":
        case "mousemove":
            if (this._model.state === "dragging") {
                const newValue = this._model.positionToValue(x, this._slider.width);
                this._model.value = newValue;
                if (this._slider.sendEvent({ source: this, timeStamp: me.timeStamp, type: "action",} as SKEvent)){
                    return true;
                }
            } 
            
            else if (me.type === "mousemove") {
                const thumbX = this._model.valueToPosition(
                    this._model.value,
                    this._slider.width
                );
                const thumbRadius = 8;
                const distance = Math.sqrt(
                    Math.pow(x - thumbX, 2) + Math.pow(y - this._slider.height / 2, 2)
                );

                if (distance <= thumbRadius + 5) {
                    this._model.state = "hover";
                } 
                else {
                    this._model.state = "idle";
                }
            }
            break;
        case "mouseup":
        case "dragend":
            if (this._model.state === "dragging") {
            this._model.state = "idle";

            if (
                this._slider.sendEvent({
                source: this,
                timeStamp: me.timeStamp,
                type: "action",
                } as SKEvent)
            )
                return true;
            }
            break;
        case "mouseenter":
            if (this._model.state !== "dragging") {
            this._model.state = "hover";
            }
            break;

        case "mouseexit":
            this._model.state = "idle";
            break;
        }

        return false;
    }
}
