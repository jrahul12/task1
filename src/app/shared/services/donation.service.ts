import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { IDonation } from '../model/data';

@Injectable({
  providedIn: 'root'
})
export class DonationService {

  BASE_URL: string = environment.BASE_URL;
  DONATE_URL: string = `${this.BASE_URL}/donation.json`;

  constructor(private _http: HttpClient) { }

  addSub$: Subject<IDonation> = new Subject<IDonation>();
  removeSub$: Subject<string> = new Subject<string>();
  editSub$: Subject<IDonation> = new Subject<IDonation>();
  updateSub$: Subject<IDonation> = new Subject<IDonation>();

  fetchAll(): Observable<IDonation[]> {
    return this._http.get<{ [key: string]: IDonation }>(this.DONATE_URL).pipe(
      map(obj => {
        const donateArr: IDonation[] = [];
        for (const key in obj) {
          donateArr.push({
            ...obj[key],
            id: key
          });
        }
        return donateArr;
      })
    );
  }

  onAdd(donation: IDonation): Observable<{ name: string }> {
    return this._http.post<{ name: string }>(
      this.DONATE_URL,
      donation
    );
  }

  onRemove(id: string): Observable<any> {
    const URL = `${this.BASE_URL}/donation/${id}.json`;
    return this._http.delete<any>(URL);
  }

  onUpdate(donation: IDonation): Observable<IDonation> {
    const URL = `${this.BASE_URL}/donation/${donation.id}.json`;
    return this._http.patch<IDonation>(URL, donation);
  }

}
