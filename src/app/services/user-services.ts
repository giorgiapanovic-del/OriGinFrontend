import { HttpClient } from '@angular/common/http';
import { inject, Service, Injectable } from '@angular/core';

@Service()
//@Injectable()
export class UserServices {
  url = "http://localhost:8080/api/auth/";

    private http = inject(HttpClient);

    login(body:{}){
        return this.http.post(this.url + 'login', body);
    }
    create(body:{}){
        return this.http.post(this.url + 'register', body);
    }

}
