import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../../environments/environment';
import { 
  RegistroFotografico, 
  CreateRegistroFotograficoRequest, 
  UpdateRegistroFotograficoRequest,
  Paciente,
  EntradaHistoriaClinica
} from '../../../core/models/auth.model';

@Component({
  selector: 'app-registros-fotograficos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card card-flush">
      <div class="card-header pt-7">
        <h3 class="card-title align-items-start flex-column">
          <span class="card-label fw-bold text-gray-900">Registro Fotográfico</span>
          <span class="text-gray-500 mt-1 fw-semibold fs-6">Fotos antes y después</span>
        </h3>
        <div class="card-toolbar">
          <button class="btn btn-primary" (click)="openModal()" [disabled]="!selectedPacienteId">
            <span class="svg-icon svg-icon-2">
              <img src="assets/metronic/assets/media/icons/duotune/general/gen035.svg" />
            </span>
            Subir Foto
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
          <div class="row g-3">
            @for (foto of fotos; track foto.id) {
              <div class="col-md-3 col-sm-6">
                <div class="card border">
                  <img [src]="foto.urlFoto" class="card-img-top" style="height: 150px; object-fit: cover;" [alt]="foto.etiqueta">
                  <div class="card-body p-2">
                    <span class="badge" [class]="getBadgeClass(foto.etiqueta)">{{ foto.etiqueta }}</span>
                    <p class="mb-0 small text-muted">{{ foto.zonaCuerpo }}</p>
                    <p class="mb-0 small">{{ foto.fechaSubida | date:'dd/MM/yyyy' }}</p>
                    <div class="mt-2">
                      <button class="btn btn-sm btn-light btn-active-light-primary me-1" (click)="editFoto(foto)">
                        <img src="assets/metronic/assets/media/icons/duotune/general/gen019.svg" class="svg-icon svg-icon-3" />
                      </button>
                      <button class="btn btn-sm btn-light btn-active-light-danger" (click)="deleteFoto(foto.id)">
                        <img src="assets/metronic/assets/media/icons/duotune/general/gen027.svg" class="svg-icon svg-icon-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            } @empty {
              <div class="col-12 text-center py-4">
                <p class="text-muted">No hay fotos registradas</p>
              </div>
            }
          </div>
        } @else {
          <div class="text-center py-4">
            <p class="text-muted">Seleccione un paciente para ver sus fotos</p>
          </div>
        }
      </div>
    </div>
    
    @if (showModal) {
      <div class="modal fade show" style="display: block; background: rgba(0,0,0,0.5);" tabindex="-1">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h3 class="modal-title">{{ editingFoto ? 'Editar' : 'Subir' }} Foto</h3>
              <button class="btn-close" (click)="closeModal()"></button>
            </div>
            <div class="modal-body">
              <div class="row g-3">
                <div class="col-md-12">
                  <label class="form-label">URL de la Foto</label>
                  <input type="text" class="form-control" [(ngModel)]="fotoForm.urlFoto" placeholder="https://..." />
                </div>
                <div class="col-md-12">
                  <label class="form-label">Etiqueta</label>
                  <select class="form-select" [(ngModel)]="fotoForm.etiqueta">
                    <option value="Antes">Antes</option>
                    <option value="Intraoperatorio">Intraoperatorio</option>
                    <option value="Despues">Después</option>
                    <option value="Evolucion">Evolución</option>
                  </select>
                </div>
                <div class="col-md-12">
                  <label class="form-label">Zona del Cuerpo</label>
                  <input type="text" class="form-control" [(ngModel)]="fotoForm.zonaCuerpo" placeholder="ej: cara, espalda" />
                </div>
                @if (!editingFoto) {
                  <div class="col-md-12">
                    <label class="form-label">Vincular a Entrada (opcional)</label>
                    <select class="form-select" [(ngModel)]="fotoForm.idEntrada">
                      <option [ngValue]="null">Sin vincular</option>
                      @for (entrada of entradas; track entrada.id) {
                        <option [value]="entrada.id">{{ entrada.fechaHora | date:'dd/MM/yyyy' }} - {{ entrada.motivoConsulta }}</option>
                      }
                    </select>
                  </div>
                }
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-light" (click)="closeModal()">Cancelar</button>
              <button class="btn btn-primary" (click)="saveFoto()">Guardar</button>
            </div>
          </div>
        </div>
      </div>
    }
  `
})
export class RegistrosFotograficosComponent implements OnInit {
  pacientes: Paciente[] = [];
  entradas: EntradaHistoriaClinica[] = [];
  fotos: RegistroFotografico[] = [];
  selectedPacienteId: number | null = null;
  showModal = false;
  editingFoto: RegistroFotografico | null = null;
  fotoForm: CreateRegistroFotograficoRequest = {
    idPaciente: 0,
    idEntrada: null,
    urlFoto: '',
    etiqueta: 'Evolucion',
    zonaCuerpo: ''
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
      this.loadFotos(id);
      this.loadEntradas(id);
    } else {
      this.selectedPacienteId = null;
      this.fotos = [];
      this.entradas = [];
    }
  }

  loadFotos(idPaciente: number): void {
    this.http.get<RegistroFotografico[]>(`${environment.apiUrl}/registrosfotograficos/paciente/${idPaciente}`).subscribe({
      next: (data) => this.fotos = data,
      error: (err) => console.error('Error loading fotos:', err)
    });
  }

  loadEntradas(idPaciente: number): void {
    this.http.get<EntradaHistoriaClinica[]>(`${environment.apiUrl}/entradashistoriaclinica/paciente/${idPaciente}`).subscribe({
      next: (data) => this.entradas = data,
      error: (err) => console.error('Error loading entradas:', err)
    });
  }

  getBadgeClass(etiqueta: string): string {
    switch (etiqueta) {
      case 'Antes': return 'bg-danger';
      case 'Despues': return 'bg-success';
      case 'Intraoperatorio': return 'bg-warning';
      default: return 'bg-info';
    }
  }

  openModal(): void {
    this.editingFoto = null;
    this.fotoForm = {
      idPaciente: this.selectedPacienteId!,
      idEntrada: null,
      urlFoto: '',
      etiqueta: 'Evolucion',
      zonaCuerpo: ''
    };
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.editingFoto = null;
  }

  editFoto(foto: RegistroFotografico): void {
    this.editingFoto = foto;
    this.fotoForm = {
      idPaciente: foto.idPaciente,
      idEntrada: foto.idEntrada || null,
      urlFoto: foto.urlFoto,
      etiqueta: foto.etiqueta,
      zonaCuerpo: foto.zonaCuerpo || ''
    };
    this.showModal = true;
  }

  saveFoto(): void {
    if (this.editingFoto) {
      const updateForm: UpdateRegistroFotograficoRequest = {
        urlFoto: this.fotoForm.urlFoto,
        etiqueta: this.fotoForm.etiqueta,
        zonaCuerpo: this.fotoForm.zonaCuerpo
      };
      this.http.put(`${environment.apiUrl}/registrosfotograficos/${this.editingFoto.id}`, updateForm).subscribe({
        next: () => { this.loadFotos(this.selectedPacienteId!); this.closeModal(); },
        error: (err) => console.error('Error updating foto:', err)
      });
    } else {
      this.fotoForm.idPaciente = this.selectedPacienteId!;
      this.http.post(`${environment.apiUrl}/registrosfotograficos`, this.fotoForm).subscribe({
        next: () => { this.loadFotos(this.selectedPacienteId!); this.closeModal(); },
        error: (err) => console.error('Error creating foto:', err)
      });
    }
  }

  deleteFoto(id: number): void {
    if (confirm('¿Eliminar esta foto?')) {
      this.http.delete(`${environment.apiUrl}/registrosfotograficos/${id}`).subscribe({
        next: () => this.loadFotos(this.selectedPacienteId!),
        error: (err) => console.error('Error deleting foto:', err)
      });
    }
  }
}
