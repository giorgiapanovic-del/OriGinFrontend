import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Botanicals } from '../models/Botanicals';

@Injectable({
  providedIn: 'root'
})
export class BotanicalsService {

  private readonly http = inject(HttpClient);
 private readonly apiUrl = 'http://localhost:8080/rest/Botanicals/';

  getAll() {
    return this.http.get<Botanicals[]>(this.apiUrl + 'list');
  }

  getAvailable() {
    return this.http.get<Botanicals[]>(this.apiUrl + 'listAvailable');
  }

  getByCategory(categoryId: number) {
    return this.http.get<Botanicals[]>(
      this.apiUrl + 'listByCategory/' + categoryId
    );
  }

  getById(id: number) {
    return this.http.get<Botanicals>(this.apiUrl + 'get/' + id);
  }
}