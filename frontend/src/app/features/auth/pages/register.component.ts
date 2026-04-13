import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div class="card shadow-sm rounded" style="width: 450px;">
        <div class="card-body p-8">
          <div class="text-center mb-8">
            <h1 class="fw-bold text-dark mb-2">Crear Cuenta</h1>
            <p class="text-muted">Únete a nuestro sistema de gestión</p>
          </div>
          
          @if (errorMessage()) {
            <div class="alert alert-danger mb-4">
              {{ errorMessage() }}
            </div>
          }
          
          <form [formGroup]="registerForm" (ngSubmit)="onRegister()">
            <div class="mb-4">
              <label class="form-label fw-bold">Nombre</label>
              <input 
                type="text" 
                formControlName="name"
                class="form-control"
                placeholder="Tu nombre completo"
              />
            </div>
            
            <div class="mb-4">
              <label class="form-label fw-bold">Email</label>
              <input 
                type="email" 
                formControlName="email"
                class="form-control"
                placeholder="correo@ejemplo.com"
              />
            </div>
            
            <div class="mb-4">
              <label class="form-label fw-bold">Contraseña</label>
              <input 
                type="password" 
                formControlName="password"
                class="form-control"
                placeholder="••••••••"
              />
            </div>
            
            <div class="mb-6">
              <label class="form-label fw-bold">Tipo de Usuario</label>
              <select formControlName="type" class="form-select">
                <option value="company">Empresa</option>
                <option value="staff">Empleado</option>
                <option value="client">Cliente</option>
              </select>
            </div>
            
            <button 
              type="submit" 
              [disabled]="loading() || registerForm.invalid"
              class="btn btn-primary w-100 py-3"
            >
              @if (loading()) {
                <span class="spinner-border spinner-border-sm me-2"></span>
                Registrando...
              } @else {
                Crear Cuenta
              }
            </button>
          </form>
          
          <div class="text-center mt-6">
            <span class="text-muted">¿Ya tienes cuenta?</span>
            <a routerLink="/auth/login" class="text-primary fw-bold ms-1">Inicia sesión</a>
          </div>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  registerForm: FormGroup;
  loading = signal(false);
  errorMessage = signal('');

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
      type: ['company']
    });
  }

  onRegister(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');

    this.authService.register(this.registerForm.value).subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMessage.set(err.error?.message || 'Error al registrar');
      }
    });
  }
}