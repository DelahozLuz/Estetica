import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div class="card shadow-sm rounded" style="width: 450px;">
        <div class="card-body p-8">
          <div class="text-center mb-8">
            <h1 class="fw-bold text-dark mb-2">Iniciar Sesión</h1>
            <p class="text-muted">Sistema de Gestión de Estética</p>
          </div>
          
          @if (errorMessage()) {
            <div class="alert alert-danger mb-4">
              {{ errorMessage() }}
            </div>
          }
          
          <form [formGroup]="loginForm" (ngSubmit)="onLogin()">
            <div class="mb-4">
              <label class="form-label fw-bold">Email</label>
              <input 
                type="email" 
                formControlName="email"
                class="form-control"
                placeholder="correo@ejemplo.com"
              />
            </div>
            
            <div class="mb-6">
              <label class="form-label fw-bold">Contraseña</label>
              <input 
                type="password" 
                formControlName="password"
                class="form-control"
                placeholder="••••••••"
              />
            </div>
            
            <button 
              type="submit" 
              [disabled]="loading() || loginForm.invalid"
              class="btn btn-primary w-100 py-3"
            >
              @if (loading()) {
                <span class="spinner-border spinner-border-sm me-2"></span>
                Procesando...
              } @else {
                Iniciar Sesión
              }
            </button>
          </form>
          
          <div class="text-center mt-6">
            <span class="text-muted">¿No tienes cuenta?</span>
            <a routerLink="/auth/register" class="text-primary fw-bold ms-1">Regístrate aquí</a>
          </div>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  loginForm: FormGroup;
  loading = signal(false);
  errorMessage = signal('');

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });
  }

  onLogin(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');

    this.authService.login(this.loginForm.value).subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMessage.set(err.error?.message || 'Error al iniciar sesión');
      }
    });
  }
}