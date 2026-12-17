import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Home } from '../models/Home';

@Injectable({
  providedIn: 'root'
})
export class HomeService {

  private apiUrl = 'http://localhost:8080/api/home';

  private http = inject(HttpClient);

  getHomeImages(): Observable<Home[]> {
    return this.http.get<Home[]>(this.apiUrl);
  }
}