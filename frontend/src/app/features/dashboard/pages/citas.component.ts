import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-citas',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="citas-page">
      <h1>Gestión de Citas</h1>
      <p>Aquí se mostrarán todas las citas del salón (para Admin/Empleado)</p>
    </div>
  `,
  styles: [`
    .citas-page h1 { color: #333; }
  `]
})
export class CitasComponent {}