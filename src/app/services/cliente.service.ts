import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cliente } from '../models';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/clientes';

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
    });
  }

  getAll(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.apiUrl, { headers: this.getHeaders() });
  }

  getById(id: string): Observable<Cliente> {
    return this.http.get<Cliente>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  getByEmail(correo: string): Observable<Cliente> {
    return this.http.get<Cliente>(`${this.apiUrl}/buscar/correo?correoElectronico=${correo}`, {
      headers: this.getHeaders(),
    });
  }

  getByName(nombre: string): Observable<Cliente> {
    return this.http.get<Cliente>(`${this.apiUrl}/buscar/nombre?nombre=${nombre}`, {
      headers: this.getHeaders(),
    });
  }

  create(cliente: Cliente): Observable<Cliente> {
    return this.http.post<Cliente>(this.apiUrl, cliente, { headers: this.getHeaders() });
  }

  update(id: string, cliente: Cliente): Observable<Cliente> {
    return this.http.put<Cliente>(`${this.apiUrl}/${id}`, cliente, { headers: this.getHeaders() });
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  existsById(id: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.apiUrl}/existe/id?idCliente=${id}`, {
      headers: this.getHeaders(),
    });
  }

  existsByEmail(email: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.apiUrl}/existe/correo?correoElectronico=${email}`, {
      headers: this.getHeaders(),
    });
  }
}
