import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Iblog } from '../model/data';

@Injectable({
  providedIn: 'root'
})
export class BlogService {

  BASE_URL: string = environment.BASE_URL;

  BLOG_URL: string = `${this.BASE_URL}/blog.json`;

  constructor(private _http: HttpClient) { }

  addSub$: Subject<Iblog> = new Subject<Iblog>();
  removeSub$: Subject<string> = new Subject<string>();
  editSub$: Subject<Iblog> = new Subject<Iblog>();
  updateSub$: Subject<Iblog> = new Subject<Iblog>();

  fetchAll(): Observable<Iblog[]> {
    return this._http.get<{ [key: string]: Iblog }>(this.BLOG_URL).pipe(
      map((obj: any) => {
        const blogArr: Iblog[] = [];
        for (const key in obj) {
          blogArr.push({
            ...obj[key],
            blogId: key
          });
        }
        return blogArr;
      })
    );
  }

  onAdd(blog: Iblog): Observable<{ name: string }> {
    return this._http.post<{ name: string }>(
      this.BLOG_URL,
      blog
    );
  }

  onRemove(id: string): Observable<any> {
    const URL = `${this.BASE_URL}/blog/${id}.json`;
    return this._http.delete<any>(URL);
  }

  onUpdate(blog: Iblog): Observable<Iblog> {
    const URL = `${this.BASE_URL}/blog/${blog.blogId}.json`;
    return this._http.patch<Iblog>(URL, blog);
  }

}
