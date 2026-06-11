import { MapPoint } from "../widgets/MapWidget"
export interface RestaurantJSON{
    id: number;
    name: string;
    address: string;
    latitude: number;
    longitude: number;
    avg_price: number;
    type: string;
    ratings: number;
    features: string[];
    description: string;
}

export interface Restaurant extends MapPoint{
    data:{
        id: number;
        name: string;
        address: string;
        avg_price: number;
        type: string;
        ratings: number;
        features: string[];
        description: string;
    }
}
export class RestaurantFinderModel {
    // Model for Restaurant Finder application
    private _restaurants: Restaurant[] = [];
    private _selectedRestaurant: Restaurant | null = null;
    private _filterFreeParking: boolean = false;
    private _filterPetFriendly: boolean = false;
    private _filterVegetarian: boolean = false;
    private _filterGlutenFree: boolean = false;
    private _minCost: number = 0;
    private _maxCost: number = 100;
    private _minRating: number = 0;
    private _maxRating: number = 5;
    private _filterType: string | null = null;
    
    public get restaurants(): Restaurant[] {
        return this._restaurants;
    }

    public set restaurants(restaurants: Restaurant[]) {
        this._restaurants = restaurants;
    }

    public get selectedRestaurant(): Restaurant | null {
        return this._selectedRestaurant;
    }

    public set selectedRestaurant(restaurant: Restaurant | null) {
        this._selectedRestaurant = restaurant;
    }

    public get filterFreeParking(): boolean {
        return this._filterFreeParking;
    }
    public set filterFreeParking(value: boolean) {
        this._filterFreeParking = value;
    }

    public get filterPetFriendly(): boolean {
        return this._filterPetFriendly;
    }
    public set filterPetFriendly(value: boolean) {
        this._filterPetFriendly = value;
    }

    public get filterVegetarian(): boolean {
        return this._filterVegetarian;
    }   
    
    public set filterVegetarian(value: boolean) {
        this._filterVegetarian = value;
    }   

    public get filterGlutenFree(): boolean {
        return this._filterGlutenFree;
    }       
    public set filterGlutenFree(value: boolean) {
        this._filterGlutenFree = value;
    }   

    public get minCost(): number {
        return this._minCost;
    }
    public set minCost(value: number) {
        this._minCost = value;
    }

    public get maxCost(): number {
        return this._maxCost;
    }
    public set maxCost(value: number) {
        this._maxCost = value;
    }

    public get minRating(): number {
        return this._minRating;
    }
    public set minRating(value: number) {
        this._minRating = value;
    }

    public get maxRating(): number {
        return this._maxRating;
    }
    public set maxRating(value: number) {
        this._maxRating = value;
    }

    public get filterType(): string | null {
        return this._filterType;
    }
    public set filterType(value: string | null) {
        this._filterType = value;
    }

    public loadRestaurantsFromJson(jsonData: RestaurantJSON[]): Restaurant[] {
        const restaurants: Restaurant[] = [];
        jsonData.forEach((item) => {
            const restaurant: Restaurant = {
                latitude: item.latitude,
                longitude: item.longitude,
                dataDisplay: "",
                data: {
                    id: item.id,
                    name: item.name,
                    address: item.address,
                    avg_price: item.avg_price,
                    type: item.type,
                    ratings: item.ratings,
                    features: item.features,
                    description: item.description,
                }
            }
            restaurants.push(restaurant);
        });
        this._restaurants = restaurants;
        if (restaurants.length > 0) {
            const costs = restaurants.map(restaurant => restaurant.data.avg_price);
            const ratings = restaurants.map(restaurant => restaurant.data.ratings);
            this._minCost = Math.min(...costs);
            this._maxCost = Math.max(...costs);
            this._minRating = Math.min(...ratings);
            this._maxRating = Math.max(...ratings);
        }
        return restaurants;
    }
    public getRestaurantTypes(): string[] {
        const typeSet = new Set<string>;
        this._restaurants.forEach(restaurant=> typeSet.add(restaurant.data.type));
        return Array.from(typeSet).sort();
    }

    public getRatingRange(): {min: number, max: number} {
        if(this._restaurants.length === 0){
            return {min: 0, max: 5};
        }
        const ratings = this._restaurants.map(restaurant => restaurant.data.ratings);
        return {
            min: Math.min(...ratings), 
            max: Math.max(...ratings)};
    }

    public getCostRange(): {min: number, max: number} {
        if(this._restaurants.length === 0){
            return {min: 0, max: 100};
        }
        const costs = this._restaurants.map(restaurant => restaurant.data.avg_price);
        return {
            min: Math.min(...costs), 
            max: Math.max(...costs)};
    }

    private hasFeature(restaurant: Restaurant, feature: string): boolean{
        const lowerCaseFeat = feature.toLowerCase();
        const featureFound = restaurant.data.features.some((feature) => {
            const lowerCaseFeatTemp = feature.toLowerCase();
            return lowerCaseFeatTemp.includes(lowerCaseFeat);
        })
        return featureFound
    }

    public getFilteredRestaurants(): Restaurant[]{
        return this._restaurants.filter((restaurant) =>{
            if(this._filterFreeParking && !this.hasFeature(restaurant, "free parking")){
                return false;
            }
            if(this._filterGlutenFree && !this.hasFeature(restaurant, "gluten free")){
                return false;
            }
            if (this._filterVegetarian && !this.hasFeature(restaurant, "vegetarian")){
                return false;
            }
            if(this._filterPetFriendly && !this.hasFeature(restaurant, "pets allowed")){
                return false;
            }

            if(restaurant.data.ratings < this._minRating || restaurant.data.ratings > this._maxRating){
                return false;
            }
            
            if(restaurant.data.avg_price< this._minCost || restaurant.data.avg_price > this._maxCost){
                return false;
            }
            if(this._filterType !== null && restaurant.data.type !== this._filterType){
                return false;
            }
            return true;
        });

    }

    public getRestaurantsMapPoints(): MapPoint[] {
        return this._restaurants;
    }

}