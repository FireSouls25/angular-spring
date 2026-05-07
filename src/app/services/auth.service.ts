import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/usuarios';
  private loggedIn = signal<boolean>(this.checkStoredAuth());

  constructor(private http: HttpClient) {}

  private checkStoredAuth(): boolean {
    return localStorage.getItem('auth') === 'true';
  }

  isLoggedIn(): boolean {
    return this.loggedIn();
  }

  login(username: string, password: string) {
    return this.http
      .post<{ mensaje: string; username: string }>(`${this.apiUrl}/login`, { username, password })
      .pipe(
        tap((response) => {
          if (response.mensaje === 'Login exitoso') {
            localStorage.setItem('auth', 'true');
            localStorage.setItem('username', username);
            this.loggedIn.set(true);
          }
        }),
      );
  }

  register(username: string, password: string) {
    return this.http
      .post<{ mensaje: string; id: number }>(`${this.apiUrl}/register`, { username, password })
      .pipe(
        tap((response) => {
          if (response.mensaje === 'Usuario registrado') {
            this.login(username, password).subscribe();
          }
        }),
      );
  }

  logout() {
    localStorage.removeItem('auth');
    localStorage.removeItem('username');
    this.loggedIn.set(false);
  }

  getUsername(): string {
    return localStorage.getItem('username') || '';
  }
}
