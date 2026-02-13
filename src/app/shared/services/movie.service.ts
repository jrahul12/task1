import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { IMovie } from '../model/data';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  BASE_URL: string = environment.BASE_URL

  MOVIE_URL: string = `${this.BASE_URL}/movies.json`

  constructor(private _http: HttpClient) { }

  addSub$: Subject<IMovie> = new Subject<IMovie>()

  removeSub$: Subject<string> = new Subject<string>()

  editSub$: Subject<IMovie> = new Subject<IMovie>()

  updateSub$: Subject<IMovie> = new Subject<IMovie>()

  fetchAll(): Observable<IMovie[]> {
    return this._http.get<IMovie[]>(this.MOVIE_URL).pipe(
      map((obj: any) => {
        const movieArr: IMovie[] = []
        for (const key in obj) {
          movieArr.push({
            ...obj[key],
            movieId: key
          })
        }
        return movieArr
      })
    )
  }
  onAdd(movie: IMovie): Observable<{ name: string }> {
    return this._http.post<{ name: string }>(
      this.MOVIE_URL,
      movie
    );
  }

  onRemove(id: string): Observable<any> {
    let URL = `${this.BASE_URL}/movies/${id}.json`
    return this._http.delete<any>(URL)
  }

  onUpdate(movie: IMovie): Observable<IMovie> {
    let Url = `${this.BASE_URL}/movies/${movie.movieId}.json`
    return this._http.patch<IMovie>(Url, movie)
  }

}
