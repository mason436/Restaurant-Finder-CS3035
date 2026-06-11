import { SKEvent } from "../simplekit/src/imperative-mode";
import { SKMapEvent } from "../widgets/MapWidget";
import { RestaurantFinderModel, Restaurant } from "./model";
import { RestaurantFinderView } from "./view";
export class RestaurantFinderController {
    private _model: RestaurantFinderModel;
    private _view: RestaurantFinderView;

    constructor(model: RestaurantFinderModel, view: RestaurantFinderView) {
        this._model = model;
        this._view = view;
    }

    private setupEventListeners(): void {
        const mapWidget = this._view.mapWidget;
        if (!mapWidget) {
            return;
        }

        mapWidget.addEventListener("point-hover", (e: SKEvent) => {
            const me = e as SKMapEvent;
            const restaurant = me.data as Restaurant;
            this._view.updateHoverDisplay(restaurant);
        });


        mapWidget.addEventListener("point-click", (e: SKEvent) => {
            const me = e as SKMapEvent;
            const restaurant = me.data as Restaurant;
            this._model.selectedRestaurant = restaurant;
            this._view.updateDetailsDisplay(restaurant);
        });
        mapWidget.addEventListener("map-click", (e: SKEvent) => {
            const me = e as SKMapEvent;
            this._model.selectedRestaurant = null;
            this._view.updateDetailsDisplay(null);
        });
    }

    private setupFilterListeners(): void {
        this._view.checkboxes.freeParking.addEventListener("action", () => {
            this._model.filterFreeParking = this._view.checkboxes.freeParking.checked;
            this.applyFilters();
        });
        this._view.checkboxes.glutenFree.addEventListener("action", () => {
            this._model.filterGlutenFree = this._view.checkboxes.glutenFree.checked;
            this.applyFilters();
        });
        this._view.checkboxes.vegetarian.addEventListener("action", () => {
            this._model.filterVegetarian = this._view.checkboxes.vegetarian.checked;
            this.applyFilters();
        });

        this._view.checkboxes.petFriendly.addEventListener("action", () => {
            this._model.filterPetFriendly = this._view.checkboxes.petFriendly.checked;
            this.applyFilters();
        });
        this._view.costSliders.min.addEventListener("action", () => {
            this._model.minCost = this._view.costSliders.min.value;

            if (this._model.minCost > this._model.maxCost) {
                this._model.minCost = this._model.maxCost;
                this._view.costSliders.min.value = this._model.minCost;
            }
            this.applyFilters();
        });
        this._view.costSliders.max.addEventListener("action", () => {
            this._model.maxCost = this._view.costSliders.max.value;
            if (this._model.maxCost < this._model.minCost) {
                this._model.maxCost = this._model.minCost;
                this._view.costSliders.max.value = this._model.maxCost;
            }
            this.applyFilters();
        });

        this._view.ratingSliders.min.addEventListener("action", () => {
            this._model.minRating = this._view.ratingSliders.min.value;
            if (this._model.minRating > this._model.maxRating) {
                this._model.minRating = this._model.maxRating;
                this._view.ratingSliders.min.value = this._model.minRating;
            }
            this.applyFilters();
        });

        
        this._view.ratingSliders.max.addEventListener("action", () => {
            this._model.maxRating = this._view.ratingSliders.max.value;
            if (this._model.maxRating < this._model.minRating) {
                this._model.maxRating = this._model.minRating;
                this._view.ratingSliders.max.value = this._model.maxRating;
            }
            this.applyFilters();
        });

        this._view.allTypesRadioButton.addEventListener("action", () => {
            this._model.filterType = null;
            this.applyFilters();
        });

        this._view.typeRadioButtons.forEach((radioButton, index) => {
            radioButton.addEventListener("action", () => {
                const types = this._model.getRestaurantTypes();
                this._model.filterType = types[index];
                this.applyFilters();
            });
        });
    }

    private applyFilters(): void {
        this._view.refreshMap();
        this._view.updateCostRangeDisplay();
        this._view.updateRatingRangeDisplay();
        this.reinitialize();
    }

    public reinitializeFilters(): void {
        this.setupFilterListeners();
    }


    public initialize(): void {
        const costRange = this._model.getCostRange();
        this._model.minCost = costRange.min;
        this._model.maxCost = costRange.max;

        this._view.costSliders.min.minValue = costRange.min;
        this._view.costSliders.min.maxValue = costRange.max;
        this._view.costSliders.min.value = costRange.min;
        
        this._view.costSliders.max.minValue = costRange.min;
        this._view.costSliders.max.maxValue = costRange.max;
        this._view.costSliders.max.value = costRange.max;
        
        const ratingRange = this._model.getRatingRange();
        this._model.minRating = ratingRange.min;
        this._model.maxRating = ratingRange.max;
        
        this._view.ratingSliders.min.minValue = ratingRange.min;
        this._view.ratingSliders.min.maxValue = ratingRange.max;
        this._view.ratingSliders.min.value = ratingRange.min;
        
        this._view.ratingSliders.max.minValue = ratingRange.min;
        this._view.ratingSliders.max.maxValue = ratingRange.max;
        this._view.ratingSliders.max.value = ratingRange.max;
        
        this._view.updateCostRangeDisplay();
        this._view.updateRatingRangeDisplay();
        
        this.setupFilterListeners();
    }

    public reinitialize(): void {
        this.setupEventListeners();
    }
}
