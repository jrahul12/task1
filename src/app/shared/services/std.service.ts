import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Istd } from '../model/data';

@Injectable({
  providedIn: 'root'
})
export class StdService {

  BASE_URL: string = environment.BASE_URL

  STD_URL: string = `${this.BASE_URL}/student.json`

  constructor(private _http: HttpClient) { }

  private addSub$: Subject<Istd> = new Subject<Istd>()

  addObs: Observable<Istd> = this.addSub$.asObservable()

  addsub(std: Istd) {
    this.addSub$.next(std)
  }

  private removeSub$: Subject<string> = new Subject<string>()

  removeObs: Observable<string> = this.removeSub$.asObservable()

  removeSub(std: string) {
    this.removeSub$.next(std)
  }

  onEdit$: Subject<Istd> = new Subject<Istd>()

  private updateSub$: Subject<Istd> = new Subject<Istd>()

  updateObs: Observable<Istd> = this.updateSub$.asObservable()

  updateSub(std: Istd) {
    this.updateSub$.next(std)
  }

  fetchAll(): Observable<Istd[]> {
    return this._http.get<Istd[]>(this.STD_URL).pipe(
      map((obj: any) => {
        let stdArr: Istd[] = []
        for (const key in obj) {
          stdArr.push({
            ...obj[key],
            stdId: key
          })
        }
        return stdArr
      })
    )
  }

  onAdd(std: Istd): Observable<Istd> {
    return this._http.post<Istd>(this.STD_URL, std)
  }

  onRemove(id: string): Observable<any> {
    let URL = `${this.BASE_URL}/student/${id}.json`
    return this._http.delete<any>(URL)
  }

  onUpdate(std: Istd) {
    return this._http.put(
      `${this.BASE_URL}/student/${std.stdId}.json`,
      std
    );
  }


}
