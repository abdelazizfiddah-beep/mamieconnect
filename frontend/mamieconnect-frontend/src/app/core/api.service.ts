import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  getRendezVous(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/rendez_vouses`);
  }

  createRendezVous(data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/rendez_vouses`, data, {
      headers: { 'Content-Type': 'application/ld+json' }
    });
  }

  getContacts(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/contacts`);
  }

  createContact(data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/contacts`, data, {
      headers: { 'Content-Type': 'application/ld+json' }
    });
  }
}
