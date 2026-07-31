import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  apiUrl = "https://your-backend-api.com/addUser";

  constructor(private http: HttpClient) {}

  addUser(data: any) {
    return this.http.post(this.apiUrl, data);
  }
  
}
