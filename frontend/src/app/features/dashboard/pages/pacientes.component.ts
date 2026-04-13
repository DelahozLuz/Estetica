import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../../environments/environment';
import { Paciente, CreatePacienteRequest, UpdatePacienteRequest, AntecedenteMedico, CreateAntecedenteMedicoRequest } from '../../../core/models/auth.model';

@Component({
  selector: 'app-pacientes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card card-flush">
      <div class="card-header pt-7">
        <h3 class="card-title align-items-start flex-column">
          <span class="card-label fw-bold text-gray-900">Pacientes</span>
          <span class="text-gray-500 mt-1 fw-semibold fs-6">{{ pacientes.length }} pacientes</span>
        </h3>
        <div class="card-toolbar">
          <button class="btn btn-primary" (click)="openModal()">
            <span class="svg-icon svg-icon-2">
              <img src="assets/metronic/assets/media/icons/duotune/general/gen035.svg" />
            </span>
            Nuevo Paciente
          </button>
        </div>
      </div>
      
      <div class="card-body">
        <table class="table align-middle table-row-dashed fs-6 gy-3">
          <thead>
            <tr class="text-start text-gray-500 fw-bold fs-7 text-uppercase gs-0">
              <th>ID</th>
              <th>Cód. Expediente</th>
              <th>Nombre</th>
              <th>Apellido</th>
              <th>Documento</th>
              <th>Teléfono</th>
              <th class="text-end">Acciones</th>
            </tr>
          </thead>
          <tbody class="fw-bold text-gray-700">
            @for (paciente of pacientes; track paciente.id) {
              <tr>
                <td>{{ paciente.id }}</td>
                <td>{{ paciente.codigoExpediente }}</td>
                <td>{{ paciente.nombre }}</td>
                <td>{{ paciente.apellido }}</td>
                <td>{{ paciente.documentoTipo }} - {{ paciente.documentoNumero }}</td>
                <td>{{ paciente.telefonoMovil }}</td>
                <td class="text-end">
                  <button class="btn btn-sm btn-light btn-active-light-success me-1" (click)="openAntecedentesModal(paciente)" title="Antecedentes Médicos">
                    <img src="assets/metronic/assets/media/icons/duotune/medicine/med001.svg" class="svg-icon svg-icon-3" />
                  </button>
                  <button class="btn btn-sm btn-light btn-active-light-primary" (click)="editPaciente(paciente)">
                    <img src="assets/metronic/assets/media/icons/duotune/general/gen019.svg" class="svg-icon svg-icon-3" />
                  </button>
                  <button class="btn btn-sm btn-light btn-active-light-danger ms-2" (click)="deletePaciente(paciente.id)">
                    <img src="assets/metronic/assets/media/icons/duotune/general/gen027.svg" class="svg-icon svg-icon-3" />
                  </button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
    
    @if (showModal) {
      <div class="modal fade show" style="display: block; background: rgba(0,0,0,0.5);" tabindex="-1">
        <div class="modal-dialog modal-dialog-centered modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h3 class="modal-title">{{ editingPaciente ? 'Editar' : 'Nuevo' }} Paciente</h3>
              <button class="btn-close" (click)="closeModal()"></button>
            </div>
            <div class="modal-body">
              <div class="row g-3">
                <div class="col-md-6">
                  <label class="form-label">Código Expediente</label>
                  <input type="text" class="form-control" [(ngModel)]="pacienteForm.codigoExpediente" />
                </div>
                <div class="col-md-6">
                  <label class="form-label">Tipo Documento</label>
                  <select class="form-select" [(ngModel)]="pacienteForm.documentoTipo">
                    <option value="DNI">DNI</option>
                    <option value="Cedula">Cédula</option>
                    <option value="Pasaporte">Pasaporte</option>
                    <option value="Otro">Otro</option>
                  </select>
                </div>
                <div class="col-md-6">
                  <label class="form-label">Número Documento</label>
                  <input type="text" class="form-control" [(ngModel)]="pacienteForm.documentoNumero" />
                </div>
                <div class="col-md-6">
                  <label class="form-label">Nombre</label>
                  <input type="text" class="form-control" [(ngModel)]="pacienteForm.nombre" />
                </div>
                <div class="col-md-6">
                  <label class="form-label">Apellido</label>
                  <input type="text" class="form-control" [(ngModel)]="pacienteForm.apellido" />
                </div>
                <div class="col-md-6">
                  <label class="form-label">Fecha Nacimiento</label>
                  <input type="date" class="form-control" [(ngModel)]="pacienteForm.fechaNacimiento" />
                </div>
                <div class="col-md-6">
                  <label class="form-label">Género</label>
                  <select class="form-select" [(ngModel)]="pacienteForm.genero">
                    <option value="Masculino">Masculino</option>
                    <option value="Femenino">Femenino</option>
                    <option value="Otro">Otro</option>
                  </select>
                </div>
                <div class="col-md-6">
                  <label class="form-label">Teléfono Móvil</label>
                  <input type="text" class="form-control" [(ngModel)]="pacienteForm.telefonoMovil" />
                </div>
                <div class="col-md-6">
                  <label class="form-label">Email</label>
                  <input type="email" class="form-control" [(ngModel)]="pacienteForm.email" />
                </div>
                <div class="col-md-6">
                  <label class="form-label">Ocupación</label>
                  <input type="text" class="form-control" [(ngModel)]="pacienteForm.ocupacion" />
                </div>
                <div class="col-md-6">
                  <label class="form-label">Grupo Sanguíneo</label>
                  <input type="text" class="form-control" [(ngModel)]="pacienteForm.grupoSanguineo" />
                </div>
                <div class="col-md-12">
                  <label class="form-label">Dirección</label>
                  <textarea class="form-control" [(ngModel)]="pacienteForm.direccion" rows="2"></textarea>
                </div>
                <div class="col-md-6">
                  <label class="form-label">Contacto Emergencia</label>
                  <input type="text" class="form-control" [(ngModel)]="pacienteForm.contactoEmergencia" />
                </div>
                <div class="col-md-6">
                  <label class="form-label">Teléfono Emergencia</label>
                  <input type="text" class="form-control" [(ngModel)]="pacienteForm.telefonoEmergencia" />
                </div>
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-light" (click)="closeModal()">Cancelar</button>
              <button class="btn btn-primary" (click)="savePaciente()">Guardar</button>
            </div>
          </div>
        </div>
      </div>
    }
    
    @if (showAntecedentesModal) {
      <div class="modal fade show" style="display: block; background: rgba(0,0,0,0.5);" tabindex="-1">
        <div class="modal-dialog modal-dialog-centered modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h3 class="modal-title">Antecedentes Médicos - {{ pacienteSeleccionado?.nombre }} {{ pacienteSeleccionado?.apellido }}</h3>
              <button class="btn-close" (click)="closeAntecedentesModal()"></button>
            </div>
            <div class="modal-body">
              <div class="row g-3">
                <div class="col-md-12">
                  <label class="form-label">Alergias</label>
                  <textarea class="form-control" [(ngModel)]="antecedenteForm.alergias" rows="2" placeholder="Describa las alergias..."></textarea>
                </div>
                <div class="col-md-12">
                  <label class="form-label">Patologíaaaaaas Crónicas</label>
                  <textarea class="form-control" [(ngModel)]="antecedenteForm.patologiasCronicas" rows="2" placeholder="Describa las patologías..."></textarea>
                </div>
                <div class="col-md-12">
                  <label class="form-label">Cirugías Previas</label>
                  <textarea class="form-control" [(ngModel)]="antecedenteForm.cirugiasPrevias" rows="2" placeholder="Describa las cirugías..."></textarea>
                </div>
                <div class="col-md-12">
                  <label class="form-label">Medicamentos Actuales</label>
                  <textarea class="form-control" [(ngModel)]="antecedenteForm.medicamentosActuales" rows="2" placeholder="Liste los medicamentos..."></textarea>
                </div>
                <div class="col-md-6">
                  <label class="form-label">Hábitos Tóxicos</label>
                  <input type="text" class="form-control" [(ngModel)]="antecedenteForm.habitosToxicos" placeholder="Ej: Fumador, Alcohol" />
                </div>
                <div class="col-md-6">
                  <label class="form-label">Observaciones Piel</label>
                  <input type="text" class="form-control" [(ngModel)]="antecedenteForm.observacionesPiel" placeholder="Observaciones de la piel" />
                </div>
                <div class="col-md-12">
                  <label class="form-label">Antecedentes Familiares</label>
                  <textarea class="form-control" [(ngModel)]="antecedenteForm.antecedentesFamiliares" rows="2" placeholder="Describa antecedentes familiares..."></textarea>
                </div>
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-light" (click)="closeAntecedentesModal()">Cancelar</button>
              <button class="btn btn-primary" (click)="saveAntecedente()">Guardar</button>
            </div>
          </div>
        </div>
      </div>
    }
  `
})
export class PacientesComponent implements OnInit {
  pacientes: Paciente[] = [];
  showModal = false;
  showAntecedentesModal = false;
  editingPaciente: Paciente | null = null;
  pacienteSeleccionado: Paciente | null = null;
  antecedenteActual: AntecedenteMedico | null = null;
  pacienteForm: CreatePacienteRequest = {
    codigoExpediente: '',
    nombre: '',
    apellido: '',
    documentoTipo: 'DNI',
    documentoNumero: '',
    fechaNacimiento: '',
    genero: 'Masculino',
    telefonoMovil: '',
    ocupacion: '',
    email: '',
    direccion: '',
    contactoEmergencia: '',
    telefonoEmergencia: '',
    grupoSanguineo: ''
  };
  antecedenteForm: CreateAntecedenteMedicoRequest = {
    idPaciente: 0,
    alergias: '',
    patologiasCronicas: '',
    cirugiasPrevias: '',
    medicamentosActuales: '',
    habitosToxicos: '',
    antecedentesFamiliares: '',
    observacionesPiel: ''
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

  openModal(): void {
    this.editingPaciente = null;
    this.pacienteForm = {
      codigoExpediente: '',
      nombre: '',
      apellido: '',
      documentoTipo: 'DNI',
      documentoNumero: '',
      fechaNacimiento: '',
      genero: 'Masculino',
      telefonoMovil: '',
      ocupacion: '',
      email: '',
      direccion: '',
      contactoEmergencia: '',
      telefonoEmergencia: '',
      grupoSanguineo: ''
    };
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.editingPaciente = null;
  }

  editPaciente(paciente: Paciente): void {
    this.editingPaciente = paciente;
    this.pacienteForm = {
      codigoExpediente: paciente.codigoExpediente,
      nombre: paciente.nombre,
      apellido: paciente.apellido,
      documentoTipo: paciente.documentoTipo,
      documentoNumero: paciente.documentoNumero,
      fechaNacimiento: paciente.fechaNacimiento,
      genero: paciente.genero,
      telefonoMovil: paciente.telefonoMovil,
      ocupacion: paciente.ocupacion || '',
      email: paciente.email || '',
      direccion: paciente.direccion || '',
      contactoEmergencia: paciente.contactoEmergencia || '',
      telefonoEmergencia: paciente.telefonoEmergencia || '',
      grupoSanguineo: paciente.grupoSanguineo || ''
    };
    this.showModal = true;
  }

  savePaciente(): void {
    if (this.editingPaciente) {
      this.http.put(`${environment.apiUrl}/pacientes/${this.editingPaciente.id}`, this.pacienteForm).subscribe({
        next: () => { this.loadPacientes(); this.closeModal(); },
        error: (err) => console.error('Error updating paciente:', err)
      });
    } else {
      this.http.post(`${environment.apiUrl}/pacientes`, this.pacienteForm).subscribe({
        next: () => { this.loadPacientes(); this.closeModal(); },
        error: (err) => console.error('Error creating paciente:', err)
      });
    }
  }

  deletePaciente(id: number): void {
    if (confirm('¿Eliminar este paciente?')) {
      this.http.delete(`${environment.apiUrl}/pacientes/${id}`).subscribe({
        next: () => this.loadPacientes(),
        error: (err) => console.error('Error deleting paciente:', err)
      });
    }
  }

  openAntecedentesModal(paciente: Paciente): void {
    this.pacienteSeleccionado = paciente;
    this.antecedenteForm = {
      idPaciente: paciente.id,
      alergias: '',
      patologiasCronicas: '',
      cirugiasPrevias: '',
      medicamentosActuales: '',
      habitosToxicos: '',
      antecedentesFamiliares: '',
      observacionesPiel: ''
    };
    this.antecedenteActual = null;
    this.http.get<AntecedenteMedico>(`${environment.apiUrl}/antecedentesmedicos/paciente/${paciente.id}`).subscribe({
      next: (data) => {
        this.antecedenteActual = data;
        this.antecedenteForm = {
          idPaciente: data.idPaciente,
          alergias: data.alergias || '',
          patologiasCronicas: data.patologiasCronicas || '',
          cirugiasPrevias: data.cirugiasPrevias || '',
          medicamentosActuales: data.medicamentosActuales || '',
          habitosToxicos: data.habitosToxicos || '',
          antecedentesFamiliares: data.antecedentesFamiliares || '',
          observacionesPiel: data.observacionesPiel || ''
        };
      },
      error: () => {}
    });
    this.showAntecedentesModal = true;
  }

  closeAntecedentesModal(): void {
    this.showAntecedentesModal = false;
    this.pacienteSeleccionado = null;
    this.antecedenteActual = null;
  }

  saveAntecedente(): void {
    if (!this.pacienteSeleccionado) return;
    
    if (this.antecedenteActual) {
      this.http.put(`${environment.apiUrl}/antecedentesmedicos/${this.antecedenteActual.id}`, this.antecedenteForm).subscribe({
        next: () => { this.closeAntecedentesModal(); },
        error: (err) => console.error('Error updating antecedente:', err)
      });
    } else {
      this.http.post(`${environment.apiUrl}/antecedentesmedicos`, this.antecedenteForm).subscribe({
        next: () => { this.closeAntecedentesModal(); },
        error: (err) => console.error('Error creating antecedente:', err)
      });
    }
  }
}
