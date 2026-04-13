import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../../environments/environment';
import { 
  EntradaHistoriaClinica, 
  CreateEntradaHistoriaClinicaRequest, 
  UpdateEntradaHistoriaClinicaRequest,
  Paciente 
} from '../../../core/models/auth.model';

@Component({
  selector: 'app-historia-clinica',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card card-flush">
      <div class="card-header pt-7">
        <h3 class="card-title align-items-start flex-column">
          <span class="card-label fw-bold text-gray-900">Historia Clínica</span>
          <span class="text-gray-500 mt-1 fw-semibold fs-6">Entradas por paciente</span>
        </h3>
        <div class="card-toolbar">
          <button class="btn btn-primary" (click)="openModal()" [disabled]="!selectedPacienteId">
            <span class="svg-icon svg-icon-2">
              <img src="assets/metronic/assets/media/icons/duotune/general/gen035.svg" />
            </span>
            Nueva Entrada
          </button>
        </div>
      </div>
      
      <div class="card-body">
        <div class="row mb-4">
          <div class="col-md-4">
            <label class="form-label">Buscar Paciente</label>
            <select class="form-select" (change)="onPacienteSelected($event)">
              <option value="">Seleccionar paciente...</option>
              @for (paciente of pacientes; track paciente.id) {
                <option [value]="paciente.id">{{ paciente.nombre }} {{ paciente.apellido }}</option>
              }
            </select>
          </div>
        </div>

        @if (selectedPacienteId) {
          <table class="table align-middle table-row-dashed fs-6 gy-3">
            <thead>
              <tr class="text-start text-gray-500 fw-bold fs-7 text-uppercase gs-0">
                <th>Fecha</th>
                <th>Motivo Consulta</th>
                <th>Profesional</th>
                <th class="text-end">Acciones</th>
              </tr>
            </thead>
            <tbody class="fw-bold text-gray-700">
              @for (entrada of entradas; track entrada.id) {
                <tr>
                  <td>{{ entrada.fechaHora | date:'dd/MM/yyyy HH:mm' }}</td>
                  <td>{{ entrada.motivoConsulta }}</td>
                  <td>{{ entrada.nombreProfesional || entrada.idProfesional }}</td>
                  <td class="text-end">
                    <button class="btn btn-sm btn-light btn-active-light-primary" (click)="editEntrada(entrada)">
                      <img src="assets/metronic/assets/media/icons/duotune/general/gen019.svg" class="svg-icon svg-icon-3" />
                    </button>
                    <button class="btn btn-sm btn-light btn-active-light-danger ms-2" (click)="deleteEntrada(entrada.id)">
                      <img src="assets/metronic/assets/media/icons/duotune/general/gen027.svg" class="svg-icon svg-icon-3" />
                    </button>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="4" class="text-center py-4">No hay entradas registradas</td>
                </tr>
              }
            </tbody>
          </table>
        } @else {
          <div class="text-center py-4">
            <p class="text-muted">Seleccione un paciente para ver su historia clínica</p>
          </div>
        }
      </div>
    </div>
    
    @if (showModal) {
      <div class="modal fade show" style="display: block; background: rgba(0,0,0,0.5);" tabindex="-1">
        <div class="modal-dialog modal-dialog-centered modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h3 class="modal-title">{{ editingEntrada ? 'Editar' : 'Nueva' }} Entrada</h3>
              <button class="btn-close" (click)="closeModal()"></button>
            </div>
            <div class="modal-body">
              <div class="row g-3">
                <div class="col-md-12">
                  <label class="form-label">Motivo Consulta</label>
                  <input type="text" class="form-control" [(ngModel)]="entradaForm.motivoConsulta" />
                </div>
                <div class="col-md-12">
                  <label class="form-label">Signos Vitales (JSON)</label>
                  <textarea class="form-control" [(ngModel)]="entradaForm.signosVitales" rows="2" placeholder='{"presion": "120/80", "temperatura": "36.5"}'></textarea>
                </div>
                <div class="col-md-12">
                  <label class="form-label">Exploración Física</label>
                  <textarea class="form-control" [(ngModel)]="entradaForm.exploracionFisica" rows="3"></textarea>
                </div>
                <div class="col-md-12">
                  <label class="form-label">Plan Tratamiento</label>
                  <textarea class="form-control" [(ngModel)]="entradaForm.planTratamiento" rows="3"></textarea>
                </div>
                <div class="col-md-12">
                  <label class="form-label">Observaciones Internas</label>
                  <textarea class="form-control" [(ngModel)]="entradaForm.observacionesInternas" rows="2"></textarea>
                </div>
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-light" (click)="closeModal()">Cancelar</button>
              <button class="btn btn-primary" (click)="saveEntrada()">Guardar</button>
            </div>
          </div>
        </div>
      </div>
    }
  `
})
export class HistoriaClinicaComponent implements OnInit {
  pacientes: Paciente[] = [];
  entradas: EntradaHistoriaClinica[] = [];
  selectedPacienteId: number | null = null;
  showModal = false;
  editingEntrada: EntradaHistoriaClinica | null = null;
  entradaForm: CreateEntradaHistoriaClinicaRequest = {
    idPaciente: 0,
    idProfesional: 1,
    motivoConsulta: '',
    signosVitales: '',
    exploracionFisica: '',
    planTratamiento: '',
    observacionesInternas: ''
  };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadPacientes();
  }

  loadPacientes(): void {
    this.http.get<Paciente[]>(`${environment.apiUrl}/pacientes`).subscribe({
      next: (data) => this.pacientes = data,
      error: (err) => console.error('Error loading pacientes:', err)
    });
  }

  onPacienteSelected(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const id = parseInt(select.value);
    if (id) {
      this.selectedPacienteId = id;
      this.loadEntradas(id);
    } else {
      this.selectedPacienteId = null;
      this.entradas = [];
    }
  }

  loadEntradas(idPaciente: number): void {
    this.http.get<EntradaHistoriaClinica[]>(`${environment.apiUrl}/entradashistoriaclinica/paciente/${idPaciente}`).subscribe({
      next: (data) => this.entradas = data,
      error: (err) => console.error('Error loading entradas:', err)
    });
  }

  openModal(): void {
    this.editingEntrada = null;
    this.entradaForm = {
      idPaciente: this.selectedPacienteId!,
      idProfesional: 1,
      motivoConsulta: '',
      signosVitales: '',
      exploracionFisica: '',
      planTratamiento: '',
      observacionesInternas: ''
    };
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.editingEntrada = null;
  }

  editEntrada(entrada: EntradaHistoriaClinica): void {
    this.editingEntrada = entrada;
    this.entradaForm = {
      idPaciente: entrada.idPaciente,
      idProfesional: entrada.idProfesional,
      motivoConsulta: entrada.motivoConsulta,
      signosVitales: entrada.signosVitales || '',
      exploracionFisica: entrada.exploracionFisica || '',
      planTratamiento: entrada.planTratamiento || '',
      observacionesInternas: entrada.observacionesInternas || ''
    };
    this.showModal = true;
  }

  saveEntrada(): void {
    if (this.editingEntrada) {
      this.http.put(`${environment.apiUrl}/entradashistoriaclinica/${this.editingEntrada.id}`, this.entradaForm).subscribe({
        next: () => { this.loadEntradas(this.selectedPacienteId!); this.closeModal(); },
        error: (err) => console.error('Error updating entrada:', err)
      });
    } else {
      this.entradaForm.idPaciente = this.selectedPacienteId!;
      this.http.post(`${environment.apiUrl}/entradashistoriaclinica`, this.entradaForm).subscribe({
        next: () => { this.loadEntradas(this.selectedPacienteId!); this.closeModal(); },
        error: (err) => console.error('Error creating entrada:', err)
      });
    }
  }

  deleteEntrada(id: number): void {
    if (confirm('¿Eliminar esta entrada?')) {
      this.http.delete(`${environment.apiUrl}/entradashistoriaclinica/${id}`).subscribe({
        next: () => this.loadEntradas(this.selectedPacienteId!),
        error: (err) => console.error('Error deleting entrada:', err)
      });
    }
  }
}
