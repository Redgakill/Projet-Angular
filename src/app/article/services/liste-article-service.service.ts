import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'any'
})
export class ListeArticleServiceService {

  constructor(private http: HttpClient) {
  }

  getArticles(): Observable<any> {
    return this.http.get<any>('http://localhost:3000/articles');
  }

  addArticle(data: any) {
    return this.http.post<any>('http://localhost:3000/articles/save', data);
  }

  deleteArticle(id: any) {
    return this.http.delete<any>('http://localhost:3000/articles/' + id);
  }
}
