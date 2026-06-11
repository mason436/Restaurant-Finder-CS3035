import { MapPoint } from "./MapWidget";

export class MapWidgetModel {
  private _points: MapPoint[] = []; //points to be drawn on the map

  private _minLon: number = 0;
  private _maxLon: number = 0;
  private _minLat: number = 0;
  private _maxLat: number = 0;
  private _boundsLocked: boolean = false;

  constructor(points: MapPoint[]) {
    this.points = points;
  }

  public get points(): MapPoint[] {
    return this._points;
  }

  public set points(points: MapPoint[]) {
    this._points = points;
    if (!this._boundsLocked) {
      this._setMinMax();
    }
  }

  public lockBounds(): void {
    this._boundsLocked = true;
  }

  public unlockBounds(): void {
    this._boundsLocked = false;
  }

  private _setMinMax(): void {
    //determine the min and max values for scaling
    //the map while drawing, so that everything is visible
    this._minLon =
      this._points.reduce((prev, curr) =>
        prev.longitude < curr.longitude ? prev : curr
      ).longitude - 0.0015;
    this._minLat =
      this._points.reduce((prev, curr) =>
        prev.latitude < curr.latitude ? prev : curr
      ).latitude - 0.0015;
    this._maxLon =
      this._points.reduce((prev, curr) =>
        prev.longitude > curr.longitude ? prev : curr
      ).longitude + 0.0015;
    this._maxLat =
      this._points.reduce((prev, curr) =>
        prev.latitude > curr.latitude ? prev : curr
      ).latitude + 0.0015;
  }

  // Function to convert latitude and longitude to canvas coordinates
  public latLonToCanvas(
    lat: number,
    lon: number,
    canvasWidth: number = 400,
    canvasHeight: number = 400
  ) {
    const x =
      ((lon - this._minLon) / (this._maxLon - this._minLon)) * canvasWidth;
    const y =
      canvasHeight -
      ((lat - this._minLat) / (this._maxLat - this._minLat)) * canvasHeight;
    return { x,y };
  }
}