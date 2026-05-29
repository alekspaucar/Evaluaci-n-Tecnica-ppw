import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private url = 'https://jsonplaceholder.typicode.com/posts'; // API de prueba confiable

  getItems(): Observable<any[]> {
    return this.http.get<any[]>(this.url);
  }

  getItemById(id: string): Observable<any> {
    return this.http.get<any>(`${this.url}/${id}`);
  }
}
