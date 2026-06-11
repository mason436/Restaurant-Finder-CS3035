import { RadioButtonModel } from "./radiobuttonModel";
import { RadioButton } from "./radiobutton";

export class RadioButtonView {
    private _radioButton: RadioButton;
    private _model: RadioButtonModel;
    private VIEW_WIDTH?: number;
    private VIEW_HEIGHT?: number;

    constructor(radioButton: RadioButton, model: RadioButtonModel) {
        this._radioButton = radioButton;
        this._model = model;
        this.VIEW_WIDTH = this._radioButton.width;
        this.VIEW_HEIGHT = this._radioButton.height;
    }

    public draw(gc: CanvasRenderingContext2D): void {
        gc.save();
        gc.translate(this._radioButton.margin, this._radioButton.margin);
        gc.translate(this._radioButton.x, this._radioButton.y);

        const centerX = (this.VIEW_WIDTH || 0) / 2;
        const centerY = (this.VIEW_HEIGHT || 0) / 2;
        const radius = Math.min((this.VIEW_WIDTH || 0), (this.VIEW_HEIGHT || 0)) / 2 - 2;

        // Draw outer circle (outline)
        gc.beginPath();
        gc.arc(centerX, centerY, radius, 0, 2 * Math.PI);
        
        // Set stroke style based on state
        if (this._model.state === "hover") {
            gc.strokeStyle = this._radioButton.highlightColour;
        } else {
            gc.strokeStyle = this._radioButton.border;
        }
    
        gc.lineWidth = 2;
        gc.stroke();
        gc.closePath();

        if (this._model.checked) {
            gc.beginPath();
            gc.arc(centerX, centerY, radius * 0.5, 0, 2 * Math.PI);
            gc.fillStyle = this._radioButton.fillColour || "black";
            gc.fill();
            gc.closePath();
        }
        gc.restore();
    }
}

