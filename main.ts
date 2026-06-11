/**
 * Main entry point for the 
 * Restaurant Finder application.
 */

import {
  startSimpleKit,
  setSKRoot,
  Settings,
} from "./simplekit/src/imperative-mode";

import {
  RestaurantFinderController,
  RestaurantFinderModel,
  RestaurantFinderView,
} from "./RestaurantFinder";

import { RestaurantJSON } from "./RestaurantFinder/model";

Settings.debug = false;

const model = new RestaurantFinderModel();
const view = new RestaurantFinderView(model);
const controller = new RestaurantFinderController(model, view);

let restaurants: RestaurantJSON[] = [];

try {
  const response = await fetch("fredericton_restaurants.json");
  restaurants = await response.json();
} catch (error) {
  console.error("Error loading restaurants:", error);
}

const allRestaurants = model.loadRestaurantsFromJson(restaurants);
controller.initialize();

view.initializeTypeButtons();
controller.reinitializeFilters();

view.initializeMap(allRestaurants);
controller.reinitialize();

setSKRoot(view.rootContainer);
startSimpleKit();