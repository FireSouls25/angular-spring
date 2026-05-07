import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-container">
      <div class="login-card">
        <div class="login-header">
          <div class="logo-icon">
            <span class="material-symbols-outlined">local_shipping</span>
          </div>
          <h1>Logistics Pro</h1>
          <p>{{ isRegister ? 'Crear tu cuenta' : 'Bienvenido de nuevo' }}</p>
        </div>

        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Usuario</label>
            <input
              type="text"
              [(ngModel)]="username"
              name="username"
              placeholder="Ingresa tu usuario"
              required
            />
          </div>

          <div class="form-group">
            <label>Contraseña</label>
            <input
              type="password"
              [(ngModel)]="password"
              name="password"
              placeholder="Ingresa tu contraseña"
              required
            />
          </div>

          @if (error) {
            <div class="error-message">{{ error }}</div>
          }

          <button type="submit" class="submit-btn" [disabled]="loading">
            {{ loading ? 'Procesando...' : isRegister ? 'Registrarse' : 'Iniciar Sesión' }}
          </button>
        </form>

        <div class="toggle-section">
          <p>
            {{ isRegister ? '¿Ya tienes una cuenta?' : '¿No tienes una cuenta?' }}
            <a (click)="toggleMode()">{{ isRegister ? 'Iniciar Sesión' : 'Registrarse' }}</a>
          </p>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .login-container {
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #f9f9ff;
      }
      .login-card {
        background: #fff;
        padding: 40px;
        border-radius: 16px;
        box-shadow: 0 4px 24px rgba(0, 0, 0, 0.1);
        width: 100%;
        max-width: 400px;
      }
      .login-header {
        text-align: center;
        margin-bottom: 32px;
      }
      .login-header .logo-icon {
        width: 56px;
        height: 56px;
        border-radius: 12px;
        background: #d7e2ff;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 16px;
        color: #001a40;
      }
      .login-header h1 {
        font-size: 24px;
        font-weight: 600;
        color: #003f87;
        margin: 0 0 8px;
      }
      .login-header p {
        color: #424752;
        margin: 0;
      }
      .form-group {
        margin-bottom: 20px;
      }
      .form-group label {
        display: block;
        font-size: 14px;
        font-weight: 500;
        color: #191c21;
        margin-bottom: 8px;
      }
      .form-group input {
        width: 100%;
        padding: 12px 16px;
        border: 1px solid #c2c6d4;
        border-radius: 8px;
        font-size: 14px;
        transition: all 0.2s;
        box-sizing: border-box;
      }
      .form-group input:focus {
        outline: none;
        border-color: #003f87;
        box-shadow: 0 0 0 2px rgba(0, 63, 135, 0.1);
      }
      .error-message {
        background: #ffdad6;
        color: #93000a;
        padding: 12px;
        border-radius: 8px;
        margin-bottom: 16px;
        font-size: 14px;
      }
      .submit-btn {
        width: 100%;
        padding: 12px;
        background: #003f87;
        color: #fff;
        border: none;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s;
      }
      .submit-btn:hover:not(:disabled) {
        background: #002a5c;
      }
      .submit-btn:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
      .toggle-section {
        text-align: center;
        margin-top: 24px;
      }
      .toggle-section p {
        color: #424752;
        margin: 0;
      }
      .toggle-section a {
        color: #003f87;
        cursor: pointer;
        font-weight: 500;
      }
      .toggle-section a:hover {
        text-decoration: underline;
      }
    `,
  ],
})
export class AuthComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  username = '';
  password = '';
  isRegister = false;
  loading = false;
  error = '';

  toggleMode() {
    this.isRegister = !this.isRegister;
    this.error = '';
  }

  onSubmit() {
    this.loading = true;
    this.error = '';

    if (this.isRegister) {
      this.authService.register(this.username, this.password).subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          this.loading = false;
          this.error = err.error?.mensaje || 'Registration failed';
        },
      });
    } else {
      this.authService.login(this.username, this.password).subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          this.loading = false;
          this.error = err.error?.mensaje || 'Invalid credentials';
        },
      });
    }
  }
}
