import{
    SKContainer,
    SKLabel,
    Layout,
} from "../simplekit/src/imperative-mode";
import { MapWidget } from "../widgets/MapWidget";
import { RestaurantFinderModel, Restaurant } from "./model";
import { CheckBox } from "../widgets/checkbox";
import { Slider } from "../widgets/slider";
import { RadioButton, RadioButtonGroup } from "../widgets/radiobutton"
import { measureText } from "../simplekit/src/utility";


export class RestaurantFinderView {
    // View for Restaurant Finder application
    private _model: RestaurantFinderModel;
    private _mapContainer: SKContainer;
    private _rootContainer: SKContainer;
    private _detailsContainer: SKContainer;
    private _mapWidget: MapWidget | null = null;
    private _filterContainer: SKContainer;
    private _hoverLabel: SKLabel;
    private _hoverLabelContainer: SKContainer;
    private _detailsTitleLabel: SKLabel; 

    private _minCostValueLabel?: SKLabel;
    private _maxCostValueLabel?: SKLabel;
    private _minRatingValueLabel?: SKLabel;
    private _maxRatingValueLabel?: SKLabel;

    public checkboxes:{
        freeParking: CheckBox;
        petFriendly: CheckBox;
        glutenFree: CheckBox;
        vegetarian: CheckBox;
    }
    public ratingSliders: {
        min: Slider;
        max: Slider;
    }
    public costSliders:{
        min: Slider;
        max: Slider;
    }
    public typeRadioButtons: RadioButton[] = [];
    public allTypesRadioButton: RadioButton;
    public typeRadioGroup: RadioButtonGroup;

    private _detailsLabels: {
        name: SKLabel;
        type: SKLabel;
        price: SKLabel;
        rating: SKLabel;
        parking: SKLabel;
        pets: SKLabel;
        vegetarian: SKLabel;
        glutenFree: SKLabel;
    } | null = null;

    constructor(model: RestaurantFinderModel) {
        this._model = model;

        this._rootContainer = new SKContainer();
        this._rootContainer.width = 1200;
        this._rootContainer.height = 720;
        this._rootContainer.layoutMethod = new Layout.CentredLayout();

        const mainContainer = new SKContainer();
        mainContainer.width = 1200;
        mainContainer.height = 720;
        mainContainer.layoutMethod = new Layout.WrapRowLayout();

        this._filterContainer = new SKContainer();
        this._filterContainer.width = 200;
        this._filterContainer.height = 720;
        this._filterContainer.layoutMethod = new Layout.WrapRowLayout();
        this._filterContainer.fill = "#f5f5dc";
        this._filterContainer.border = "gray";
        this._filterContainer.padding = 10;

        const filtersTitleLabel = new SKLabel({ text: "Filters:" });
        filtersTitleLabel.width = 180;
        this._filterContainer.addChild(filtersTitleLabel);

        this.createFilters();

        const mapDetailsContainer = new SKContainer();
        mapDetailsContainer.width = 1000;
        mapDetailsContainer.height = 720;
        mapDetailsContainer.layoutMethod = new Layout.WrapRowLayout();

        const mapLabelContainer = new SKContainer();
        mapLabelContainer.width = 700;
        mapLabelContainer.height = 720;
        mapLabelContainer.layoutMethod = new Layout.WrapRowLayout();
        mapLabelContainer.fill = "#f5f5dc";
        mapLabelContainer.border = "grey";
        
        const mapTitleLabel = new SKLabel({ text: "Map:" });
        mapTitleLabel.width = 700;
        mapLabelContainer.addChild(mapTitleLabel);
        
        this._mapContainer = new SKContainer();
        this._mapContainer.width = 700;
        this._mapContainer.height = 715;
        this._mapContainer.layoutMethod = new Layout.CentredLayout();
        mapLabelContainer.addChild(this._mapContainer);

        this._detailsContainer = new SKContainer();
        this._detailsContainer.width = 300;
        this._detailsContainer.height = 720;
        this._detailsContainer.layoutMethod = new Layout.WrapRowLayout();
        this._detailsContainer.fill = "#f5f5dc"; 
        this._detailsContainer.border = "gray";
        this._detailsContainer.padding = 10;

        const detailsTitleLabel = new SKLabel({ text: "Details:" });
        detailsTitleLabel.width = 280;
        this._detailsTitleLabel = detailsTitleLabel;
        this._detailsContainer.addChild(detailsTitleLabel);

        this._hoverLabelContainer = new SKContainer();
        this._hoverLabelContainer.width = 280;
        this._hoverLabelContainer.layoutMethod = new Layout.WrapRowLayout();
        this._detailsContainer.addChild(this._hoverLabelContainer);

        this._hoverLabel = new SKLabel({
        text: "",
        align: "left",
        });
        this._hoverLabel.width = 270;
        this._hoverLabel.font = "14pt sans-serif"; 
        
        this.updateHoverDisplay(null);

        mapDetailsContainer.addChild(mapLabelContainer);
        mapDetailsContainer.addChild(this._detailsContainer);

        mainContainer.addChild(this._filterContainer);
        mainContainer.addChild(mapDetailsContainer);

        this._rootContainer.addChild(mainContainer);
    }

    private createFilters(): void {
        
        this.checkboxes = {
            freeParking: new CheckBox({ checked: false }),
            glutenFree: new CheckBox({ checked: false }),
            vegetarian: new CheckBox({ checked: false }),
            petFriendly: new CheckBox({ checked: false }),
        };
        const createCheckbox = (label: string, checkbox: CheckBox) => {
            const boxAndLabel = new SKContainer();
            boxAndLabel.width = 180;
            boxAndLabel.height = 25;
            boxAndLabel.layoutMethod = new Layout.WrapRowLayout();
            const cbLabel = new SKLabel({ text: label});
            cbLabel.width = 150;
            boxAndLabel.addChild(cbLabel);
            boxAndLabel.addChild(checkbox);
            this._filterContainer.addChild(boxAndLabel);
        };
        createCheckbox("Free Parking:", this.checkboxes.freeParking);
        createCheckbox("Gluten Free:", this.checkboxes.glutenFree);
        createCheckbox("Vegetarian:", this.checkboxes.vegetarian);
        createCheckbox("Pet Friendly:", this.checkboxes.petFriendly);

        const costLabel = new SKLabel({ text: "Cost Range" });
        costLabel.width = 180;
        this._filterContainer.addChild(costLabel);

        this._minCostValueLabel = new SKLabel({ text: "", align: "left" });
        this._minCostValueLabel.font = "10pt sans-serif";
        this._minCostValueLabel.width = 180;
        this._maxCostValueLabel = new SKLabel({ text: "", align: "left" });
        this._maxCostValueLabel.font = "10pt sans-serif";
        this._maxCostValueLabel.width = 180;

        const minCostLabel = new SKLabel({ text: "Min Price:" });
        minCostLabel.width = 180;
        this._filterContainer.addChild(minCostLabel);
        this._filterContainer.addChild(this._minCostValueLabel);

        this.costSliders = {
        min: new Slider({
            minValue: 0,
            maxValue: 100,
            value: 0,
            width: 180,
            height: 20,
            }),
        max: new Slider({
            minValue: 0,
            maxValue: 100,
            value: 100,
            width: 180,
            height: 20,
            }),
        };
        this._filterContainer.addChild(this.costSliders.min);

        const maxCostLabel = new SKLabel({ text: "Max Price:" });
        maxCostLabel.width = 180;
        this._filterContainer.addChild(maxCostLabel);
        this._filterContainer.addChild(this._maxCostValueLabel);

        this._filterContainer.addChild(this.costSliders.max);

        const ratingLabel = new SKLabel({ text: "Rating Range:" });
        ratingLabel.width = 180;
        this._filterContainer.addChild(ratingLabel);

        this._minRatingValueLabel = new SKLabel({ text: "", align: "left" });
        this._minRatingValueLabel.font = "10pt sans-serif";
        this._minRatingValueLabel.width = 180;
        this._maxRatingValueLabel = new SKLabel({ text: "", align: "left" });
        this._maxRatingValueLabel.font = "10pt sans-serif";
        this._maxRatingValueLabel.width = 180;
        
        const minRatingLabel = new SKLabel({ text: "Min Rating:" });
        minRatingLabel.width = 180;
        this._filterContainer.addChild(minRatingLabel);
        this._filterContainer.addChild(this._minRatingValueLabel);

        this.ratingSliders = {
        min: new Slider({
            minValue: 0,
            maxValue: 5,
            value: 0,
            width: 180,
            height: 20,
        }),
        max: new Slider({
            minValue: 0,
            maxValue: 5,
            value: 5,
            width: 180,
            height: 20,
        }),
    };

    this._filterContainer.addChild(this.ratingSliders.min);

    const maxRatingLabel = new SKLabel({ text: "Max Rating:" });
    maxRatingLabel.width = 180;
    this._filterContainer.addChild(maxRatingLabel);
    this._filterContainer.addChild(this._maxRatingValueLabel);

    this._filterContainer.addChild(this.ratingSliders.max);

    const typeLabel = new SKLabel({ text: "Restaurant Type:" });
    typeLabel.width = 180;
    this._filterContainer.addChild(typeLabel);
    this.typeRadioGroup = new RadioButtonGroup();

    this.allTypesRadioButton = new RadioButton({ checked: true });
    this.allTypesRadioButton.width = 20;
    this.allTypesRadioButton.height = 20;
    this.typeRadioGroup.addRadioButton(this.allTypesRadioButton);
    
    const allTypesLabel = new SKLabel({ text: "All Types" });
    allTypesLabel.width = 150;
    
    const allTypesRow = new SKContainer();
    allTypesRow.width = 180;
    allTypesRow.height = 25;
    allTypesRow.layoutMethod = new Layout.WrapRowLayout();
    allTypesRow.addChild(this.allTypesRadioButton);
    allTypesRow.addChild(allTypesLabel);
    this._filterContainer.addChild(allTypesRow);
    }


    public initializeTypeButtons(): void {
        const types = this._model.getRestaurantTypes();
        this.typeRadioButtons.forEach(radioButton => {

        const children = [...this._filterContainer.children];
        children.forEach(child => {
            if (child instanceof SKContainer) {
                const radioButtonInRow = child.children.find(c => c === radioButton);
                if (radioButtonInRow) {
                    this._filterContainer.removeChild(child);
                    this.typeRadioGroup.removeRadioButton(radioButton);
                }
            }
            });
        });
        this.typeRadioButtons = [];
        types.forEach(type => {
            const typeRadioButton = new RadioButton({ checked: false });
            typeRadioButton.width = 20;
            typeRadioButton.height = 20;
            this.typeRadioGroup.addRadioButton(typeRadioButton);
            
            const typeLabel = new SKLabel({ text: type });
            typeLabel.width = 150;
            
            const typeRow = new SKContainer();
            typeRow.width = 180;
            typeRow.height = 25;
            typeRow.layoutMethod = new Layout.WrapRowLayout();
            typeRow.addChild(typeRadioButton);
            typeRow.addChild(typeLabel);
            this._filterContainer.addChild(typeRow);
            
            this.typeRadioButtons.push(typeRadioButton);
        });
    }

    public updateCostRangeDisplay(): void {
        this.costSliders.min.value = this._model.minCost;
        this.costSliders.max.value = this._model.maxCost;
        if (this._minCostValueLabel && this._maxCostValueLabel) {
            this._minCostValueLabel.text = `\$${this._model.minCost.toFixed(0)}`;
            this._maxCostValueLabel.text = `\$${this._model.maxCost.toFixed(0)}`;
        }
    }

    public updateRatingRangeDisplay(): void {
        this.ratingSliders.min.value = this._model.minRating;
        this.ratingSliders.max.value = this._model.maxRating;
        if (this._minRatingValueLabel && this._maxRatingValueLabel) {
            this._minRatingValueLabel.text = this._model.minRating.toFixed(1);
            this._maxRatingValueLabel.text = this._model.maxRating.toFixed(1);
        }
    }

    public get rootContainer(): SKContainer {
        return this._rootContainer;
    }

    public initializeMap(restaurants: Restaurant[]): void {
        this._mapWidget = new MapWidget(restaurants, {
            width: 700,
            height: 670,
            fill: "#6ba86f", 
        });
        this._mapWidget.border = "black";
        this._mapContainer.addChild(this._mapWidget);
        this._mapWidget.model.lockBounds();
        this.refreshMap();
    }

    public refreshMap(): void {
        if (!this._mapWidget) {
            const allRestaurants = this._model.restaurants;
            if (allRestaurants.length > 0) {
                this.initializeMap(allRestaurants);
                return;
            }
            return;
        }

        const filteredRestaurants = this._model.getFilteredRestaurants();
        this._mapWidget.updatePoints(filteredRestaurants);
    }

    private wrapText(text: string, maxWidth: number, font: string): string[] {
        const words = text.split(" ");
        const lines: string[] = [];
        let currentLine = "";

        for (const word of words) {
            const testLine = currentLine ? `${currentLine} ${word}` : word;
            const measurement = measureText(testLine, font);
            
            if (measurement && measurement.width <= maxWidth) {
                currentLine = testLine;
            } 
            else {
                if (currentLine) {
                    lines.push(currentLine);
                }
                currentLine = word;
            }
        }

        if (currentLine) {
            lines.push(currentLine);
        }
        return lines.length > 0 ? lines : [text];
    }

    public updateHoverDisplay(restaurant: Restaurant | null): void {
        const children = [...this._hoverLabelContainer.children];
        children.forEach(child => {
            this._hoverLabelContainer.removeChild(child);
        });

        if (restaurant) {
            this._hoverLabel.text = `${restaurant.data.type} – ${restaurant.data.ratings.toFixed(1)}`;
            this._hoverLabel.margin = 5; 
            this._hoverLabelContainer.addChild(this._hoverLabel);
        } 
        else {
            const initialText = "Hover over a restaurant to see the type & Rating, click for more details";
            const font = "14pt sans-serif";
            const maxTextWidth = 270 - 10; 
            const lines = this.wrapText(initialText, maxTextWidth, font);
            
            lines.forEach(line => {
                const label = new SKLabel({ text: line, align: "left" });
                label.width = 270;
                label.font = font;
                label.margin = 5;
                this._hoverLabelContainer.addChild(label);
            });
        }
    }

    public updateDetailsDisplay(restaurant: Restaurant | null): void {
        const children = [...this._detailsContainer.children];
        children.forEach((child) => {
            if (child !== this._hoverLabelContainer && child !== this._detailsTitleLabel) {
                this._detailsContainer.removeChild(child);
            }
        });
        const hoverChildren = [...this._hoverLabelContainer.children];
        hoverChildren.forEach(child => {
            this._hoverLabelContainer.removeChild(child);
        });
        this._detailsLabels = null;

        if (!restaurant) {
            return;
        }

        const CADDollar = new Intl.NumberFormat("en-CA", {
            style: "currency",
            currency: "CAD",
        });

        const hasParking = restaurant.data.features.some((f) => f.toLowerCase().includes("parking"));
        const hasPets = restaurant.data.features.some((f) => f.toLowerCase().includes("pets"));
        const hasVegetarian = restaurant.data.features.some((f) => f.toLowerCase().includes("vegetarian"));
        const hasGlutenFree = restaurant.data.features.some((f) => f.toLowerCase().includes("gluten free"));

        const font = "14pt sans-serif";
        const maxTextWidth = 270 - 10;

        this._detailsLabels = {
            name: new SKLabel({ 
                text: `Name: ${restaurant.data.name}`,
                align: "left",
            }),
            type: new SKLabel({ 
                text: `Type: ${restaurant.data.type}`,
                align: "left",
            }),
            price: new SKLabel({
                text: `Avg. Cost: ${CADDollar.format(restaurant.data.avg_price)}`,
                align: "left",
            }),
            rating: new SKLabel({
                text: `Rating: ${restaurant.data.ratings.toFixed(1)}`,
                align: "left",
            }),
            parking: new SKLabel({
                text: `Parking: ${hasParking ? "Yes" : "No"}`,
                align: "left",
            }),
            pets: new SKLabel({
                text: `Pets Allowed: ${hasPets ? "Yes" : "No"}`,
                align: "left",
            }),
            vegetarian: new SKLabel({
                text: `Vegetarian Options: ${hasVegetarian ? "Yes" : "No"}`,
                align: "left",
            }),
            glutenFree: new SKLabel({
                text: `Gluten Free Options: ${hasGlutenFree ? "Yes" : "No"}`,
                align: "left",
            }),
        };

        Object.values(this._detailsLabels).forEach((label) => {
            label.width = 270;
            label.font = font;
            label.margin = 5; 
        });

        
        this._detailsContainer.addChild(this._detailsLabels.name);
        this._detailsContainer.addChild(this._detailsLabels.type);
        this._detailsContainer.addChild(this._detailsLabels.price);
        this._detailsContainer.addChild(this._detailsLabels.rating);
        this._detailsContainer.addChild(this._detailsLabels.parking);
        this._detailsContainer.addChild(this._detailsLabels.pets);
        this._detailsContainer.addChild(this._detailsLabels.vegetarian);
        this._detailsContainer.addChild(this._detailsLabels.glutenFree);
        
        const addressText = `Address: ${restaurant.data.address}`;
        const addressLines = this.wrapText(addressText, maxTextWidth, font);
        addressLines.forEach(line => {
        const label = new SKLabel({ text: line, align: "left" });
        label.width = 270;
        label.font = font; 
        label.margin = 5; 
        this._detailsContainer.addChild(label);
        });
        
        const descriptionText = `Description: ${restaurant.data.description}`;
        const descriptionLines = this.wrapText(descriptionText, maxTextWidth, font);
        descriptionLines.forEach(line => {
        const label = new SKLabel({ text: line, align: "left" });
        label.width = 270;
        label.font = font; 
        label.margin = 5; 
        this._detailsContainer.addChild(label);
        });
    }

    public get mapWidget(): MapWidget | null {
        return this._mapWidget;
    }
}
