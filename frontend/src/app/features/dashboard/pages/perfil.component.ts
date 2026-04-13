import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="perfil-page">
      <h1>Mi Perfil</h1>
      <div class="perfil-info">
        <p><strong>Nombre:</strong> {{ user?.nombre }}</p>
        <p><strong>Email:</strong> {{ user?.email }}</p>
        <p><strong>Rol:</strong> {{ user?.role }}</p>
        <p><strong>ID:</strong> {{ user?.id }}</p>
      </div>
    </div>
  `,
  styles: [`
    .perfil-page h1 { color: #333; margin-bottom: 1rem; }
    .perfil-info { background: #f9f9f9; padding: 1.5rem; border-radius: 10px; }
    .perfil-info p { margin: 0.5rem 0; color: #555; }
  `]
})
export class PerfilComponent {
  user: any;

  constructor(private authService: AuthService) {
    this.user = this.authService.getCurrentUser();
  }
}