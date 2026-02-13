import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Icar } from '../model/data';

@Injectable({
  providedIn: 'root'
})
export class carservice {

  BASE_URL: string = environment.BASE_URL;
  CARS_URL: string = `${this.BASE_URL}/cars.json`;

  constructor(private _http: HttpClient) { }

  addSub$ = new Subject<Icar>();
  removeSub$ = new Subject<string>();
  updateSub$ = new Subject<Icar>();
  editSub$ = new Subject<Icar>();

  fetchAll(): Observable<Icar[]> {
    return this._http.get<{ [key: string]: Icar }>(this.CARS_URL)
      .pipe(
        map(obj => {
          const carsArr: Icar[] = [];
          for (const key in obj) {
            carsArr.push({
              ...obj[key],
              id: key
            });
          }
          return carsArr;
        })
      );
  }

  onAdd(cars: Icar): Observable<{ name: string }> {
    return this._http.post<{ name: string }>(
      this.CARS_URL,
      cars
    );
  }

  onRemove(id: string): Observable<any> {
    return this._http.delete(
      `${this.BASE_URL}/cars/${id}.json`
    );
  }

  onUpdate(cars: Icar): Observable<Icar> {
    return this._http.patch<Icar>(
      `${this.BASE_URL}/cars/${cars.id}.json`,
      cars
    );
  }
}
