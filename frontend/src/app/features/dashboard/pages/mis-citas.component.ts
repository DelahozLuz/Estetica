import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-mis-citas',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="mis-citas-page">
      <h1>Mis Citas</h1>
      <p>Aquí se mostrarán tus citas programadas</p>
    </div>
  `,
  styles: [`
    .mis-citas-page h1 { color: #333; }
  `]
})
export class MisCitasComponent {}