import { SKEvent, SKMouseEvent } from "../../simplekit/src/events";
import { SKElement, SKElementProps, Style } from "../../simplekit/src/widget";
import { requestMouseFocus } from "../../simplekit/src/dispatch";
import { SliderController } from "./sliderController";
import { SliderModel } from "./sliderModel";
import { SliderView } from "./sliderView";

export type SliderProps = SKElementProps & {
    minValue?: number;
    maxValue?: number;
    value?: number;
    trackColour?: string;
    activeTrackColour?: string;
    thumbColour?: string;
    thumbHoverColour?: string;
    thumbActiveColour?: string;
};

export class Slider extends SKElement {
    private _model: SliderModel;
    private _view: SliderView;
    private _controller: SliderController;

    protected _trackColour: string = "#e7e7e7ff";
    set trackColour(tc: string) {
        this._trackColour = tc;
    }
    get trackColour() {
        return this._trackColour;
    }

    protected _activeTrackColour: string = "#49ac4cff";
        set activeTrackColour(atc: string) {
        this._activeTrackColour = atc;
    }
    get activeTrackColour() {
        return this._activeTrackColour;
    }

    protected _thumbColour: string = "#49ac4cff";
    set thumbColour(tc: string) {
        this._thumbColour = tc;
    }
    get thumbColour() {
        return this._thumbColour;
    }

    protected _thumbHoverColour: string = "#1fc5f8ff";
    set thumbHoverColour(thc: string) {
        this._thumbHoverColour = thc;
    }
    get thumbHoverColour() {
        return this._thumbHoverColour;
    }

    protected _thumbActiveColour: string = "#218ee7ff";
    set thumbActiveColour(tac: string) {
        this._thumbActiveColour = tac;
    }
    get thumbActiveColour() {
        return this._thumbActiveColour;
    }

    constructor({
        minValue = 0,
        maxValue = 100,
        value,
        trackColour = "#e7e7e7ff",
        activeTrackColour = "#49ac4cff",
        thumbColour = "#49ac4cff",
        thumbHoverColour = "#1fc5f8ff",
        thumbActiveColour = "#218ee7ff",
        fill = Style.defaultColour,
        border = "black",
        width = 200,
        height = 20,
        margin = 5,
        ...elementProps
    }: SliderProps = {}) {
        super(elementProps);
        this.fill = fill;
        this.width = width;
        this.height = height;
        this.border = border;
        this._trackColour = trackColour;
        this._activeTrackColour = activeTrackColour;
        this._thumbColour = thumbColour;
        this._thumbHoverColour = thumbHoverColour;
        this._thumbActiveColour = thumbActiveColour;

        const initialValue =
            value !== undefined
                ? value
                : (minValue + maxValue) / 2;

        this._model = new SliderModel(minValue, maxValue, initialValue);
        this._view = new SliderView(this, this._model);
        this._controller = new SliderController(this, this._model);

        this.layout();
    }

    public draw(gc: CanvasRenderingContext2D): void {
        super.draw(gc);
        this._view.draw(gc);
    }

    public get value() {
        return this._model.value;
    }

    public set value(v: number) {
        this._model.value = v;
    }

    public get minValue() {
        return this._model.minValue;
    }

    public set minValue(v: number) {
        this._model.minValue = v;
    }

    public get maxValue() {
        return this._model.maxValue;
    }

    public set maxValue(v: number) {
        this._model.maxValue = v;
    }

    public sendEvent(e: SKEvent, capture?: boolean): boolean {
        return super.sendEvent(e, capture);
    }

    handleMouseEvent(me: SKMouseEvent): boolean {
        if (me.type === "mousedown") {
            const handled = this._controller.handleMouseEvent(me);
            if (handled) {
                requestMouseFocus(this);
            }
            return handled;
        }
        const handled = this._controller.handleMouseEvent(me);
        return handled;
    }

    handleMouseEventCapture(me: SKMouseEvent): boolean {
        if (this._model.state === "dragging" && (me.type === "drag" || me.type === "mousemove" || me.type === "mouseup" || me.type === "dragend")) {
            this._controller.handleMouseEvent(me);
            return true;
        }
        return false;
    }
}
