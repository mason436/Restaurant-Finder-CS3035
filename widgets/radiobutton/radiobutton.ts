import { SKEvent, SKMouseEvent } from "../../simplekit/src/events";
import { SKElement, SKElementProps, Style } from "../../simplekit/src/widget";
import { RadioButtonController } from "./radiobuttonController";
import { RadioButtonModel } from "./radiobuttonModel";
import { RadioButtonView } from "./radiobuttonView";
import { RadioButtonGroup } from "./radiobuttonGroup";

export type RadioButtonProps = SKElementProps & { checked?: boolean; fillColour?: string };

export class RadioButton extends SKElement {
    private _model: RadioButtonModel;
    private _view: RadioButtonView;
    private _controller: RadioButtonController;
    public group: RadioButtonGroup | null = null;

    protected _highlightColour = Style.highlightColour;
    set highlightColour(hc: string) {
        this._highlightColour = hc;
    }
    get highlightColour() {
        return this._highlightColour;
    }

    protected _fillColour: string = "black";
    set fillColour(fc: string) {
        this._fillColour = fc;
    }
    get fillColour() {
        return this._fillColour;
    }

    constructor({
        checked = false,
        fillColour = "black",
        fill = Style.defaultColour,
        border = "black",
        width = 20,
        height = 20,
        margin = 5,
        ...elementProps
    }: RadioButtonProps = {}) {
        super(elementProps);
        this.fill = fill;
        this.width = width;
        this.height = height;
        this.border = border;
        this._fillColour = fillColour;

        this._model = new RadioButtonModel(checked);
        this._view = new RadioButtonView(this, this._model);
        this._controller = new RadioButtonController(this, this._model);
        this.layout();
    }

    public draw(gc: CanvasRenderingContext2D): void {
        super.draw(gc);
        this._view.draw(gc);
    }

    public get checked() {
        return this._model.checked;
    }
    
    public set checked(value: boolean) {
        this._model.checked = value;
    }

    public sendEvent(e: SKEvent, capture?: boolean): boolean {
        return super.sendEvent(e, capture);
    }

    handleMouseEvent(me: SKMouseEvent): boolean {
        this._controller.handleMouseEvent(me);
        return true;
    }
}
