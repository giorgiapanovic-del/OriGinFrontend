import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Categories } from '../models/Categories';

@Injectable({
  providedIn: 'root'
})
export class CategoriesService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = 'http://localhost:8080/rest/Categories/';

   getAll() {
    return this.http.get<Categories[]>(this.apiUrl + 'list');
  }

  getActive() {
    return this.http.get<Categories[]>(this.apiUrl + 'listActive');
  }

  getById(id: number) {
    return this.http.get<Categories>(this.apiUrl + 'get/' + id);
  }
}