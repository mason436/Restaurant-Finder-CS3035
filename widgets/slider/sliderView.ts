import { SliderModel } from "./sliderModel";
import { Slider } from "./slider";

export class SliderView {
    private _slider: Slider;
    private _model: SliderModel;
    private VIEW_WIDTH?: number;
    private VIEW_HEIGHT?: number;

    constructor(slider: Slider, model: SliderModel) {
        this._slider = slider;
        this._model = model;
        this.VIEW_WIDTH = this._slider.width;
        this.VIEW_HEIGHT = this._slider.height;
    }


    public draw(gc: CanvasRenderingContext2D): void {
        gc.save();
        gc.translate(this._slider.margin, this._slider.margin);
        gc.translate(this._slider.x, this._slider.y);

        const width = this.VIEW_WIDTH || 0;
        const height = this.VIEW_HEIGHT || 0;
        const trackHeight = 4;
        const trackY = height / 2 - trackHeight / 2;
        const thumbRadius = 8;

        gc.beginPath();
        gc.rect(thumbRadius, trackY, width - 2 * thumbRadius, trackHeight);
        gc.fillStyle = this._slider.trackColour || "#e0e0e0";
        gc.fill();
        gc.closePath();

        const thumbX = this._model.valueToPosition(this._model.value, width);
        if (thumbX > thumbRadius) {
            gc.beginPath();
            gc.rect(thumbRadius, trackY, thumbX - thumbRadius, trackHeight);
            gc.fillStyle = this._slider.activeTrackColour || "#4CAF50";
            gc.fill();
            gc.closePath();
        }

   
        gc.beginPath();
        gc.arc(thumbX, height / 2, thumbRadius, 0, 2 * Math.PI);

        if (this._model.state === "dragging") {
            gc.fillStyle = this._slider.thumbActiveColour || "#2196F3";
        } 
        else if (this._model.state === "hover") {
            gc.fillStyle = this._slider.thumbHoverColour || "#1976D2";
        } 
        else {
            gc.fillStyle = this._slider.thumbColour || "#4CAF50";
        }
    
        gc.fill();
        gc.strokeStyle = this._slider.border || "black";
        gc.lineWidth = 1;
        gc.stroke();
        gc.closePath();

        gc.restore();
    } 

}

