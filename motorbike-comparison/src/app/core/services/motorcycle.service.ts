import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Motorcycle } from '../models/motorcycle';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MotorcycleService {
  private apiUrl = 'http://localhost:3000/motorcycles';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Motorcycle[]> {
    return this.http.get<Motorcycle[]>(this.apiUrl);
  }

  getById(id: number): Observable<Motorcycle> {
    return this.http.get<Motorcycle>(`${this.apiUrl}/${id}`);
  }

  add(moto: Motorcycle): Observable<Motorcycle> {
    return this.http.post<Motorcycle>(this.apiUrl, moto);
  }
}
