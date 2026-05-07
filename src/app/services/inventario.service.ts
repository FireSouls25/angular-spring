import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Inventario {
  idInventario: string;
  cantidad: number;
  disponibilidad: boolean;
  categoria?: string;
}

@Injectable({
  providedIn: 'root',
})
export class InventarioService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/inventario';

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
    });
  }

  getAll(): Observable<Inventario[]> {
    return this.http.get<Inventario[]>(this.apiUrl, { headers: this.getHeaders() });
  }

  getById(id: string): Observable<Inventario> {
    return this.http.get<Inventario>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  create(inventario: Inventario): Observable<Inventario> {
    return this.http.post<Inventario>(this.apiUrl, inventario, { headers: this.getHeaders() });
  }

  update(id: string, inventario: Inventario): Observable<Inventario> {
    return this.http.put<Inventario>(`${this.apiUrl}/${id}`, inventario, {
      headers: this.getHeaders(),
    });
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }
}
