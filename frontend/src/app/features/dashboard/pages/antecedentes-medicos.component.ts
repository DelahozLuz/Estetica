import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../../environments/environment';
import { 
  AntecedenteMedico, 
  CreateAntecedenteMedicoRequest, 
  UpdateAntecedenteMedicoRequest,
  Paciente 
} from '../../../core/models/auth.model';

@Component({
  selector: 'app-antecedentes-medicos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card card-flush">
      <div class="card-header pt-7">
        <h3 class="card-title align-items-start flex-column">
          <span class="card-label fw-bold text-gray-900">Antecedentes Médicos</span>
          <span class="text-gray-500 mt-1 fw-semibold fs-6">Gestión de antecedentes</span>
        </h3>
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
          <div class="card border mb-4">
            <div class="card-header">
              <h5 class="mb-0">Paciente: {{ selectedPacienteNombre }}</h5>
            </div>
            <div class="card-body">
              @if (antecedente) {
                <div class="row g-3">
                  <div class="col-md-12">
                    <label class="form-label">Alergias</label>
                    <textarea class="form-control" [(ngModel)]="antecedenteForm.alergias" rows="2"></textarea>
                  </div>
                  <div class="col-md-12">
                    <label class="form-label">Patologías Crónicas</label>
                    <textarea class="form-control" [(ngModel)]="antecedenteForm.patologiasCronicas" rows="2"></textarea>
                  </div>
                  <div class="col-md-12">
                    <label class="form-label">Cirugías Previas</label>
                    <textarea class="form-control" [(ngModel)]="antecedenteForm.cirugiasPrevias" rows="2"></textarea>
                  </div>
                  <div class="col-md-12">
                    <label class="form-label">Medicamentos Actuales</label>
                    <textarea class="form-control" [(ngModel)]="antecedenteForm.medicamentosActuales" rows="2"></textarea>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">Hábitos Tóxicos</label>
                    <input type="text" class="form-control" [(ngModel)]="antecedenteForm.habitosToxicos" />
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">Observaciones Piel</label>
                    <input type="text" class="form-control" [(ngModel)]="antecedenteForm.observacionesPiel" />
                  </div>
                  <div class="col-md-12">
                    <label class="form-label">Antecedentes Familiares</label>
                    <textarea class="form-control" [(ngModel)]="antecedenteForm.antecedentesFamiliares" rows="2"></textarea>
                  </div>
                  <div class="col-md-12">
                    <button class="btn btn-primary" (click)="saveAntecedente()">Guardar</button>
                  </div>
                </div>
              } @else {
                <div class="text-center py-4">
                  <p class="text-muted">No hay antecedentes registrados</p>
                  <button class="btn btn-primary" (click)="createAntecedente()">Crear Antecedentes</button>
                </div>
              }
            </div>
          </div>
        } @else {
          <div class="text-center py-4">
            <p class="text-muted">Seleccione un paciente para gestionar sus antecedentes médicos</p>
          </div>
        }
      </div>
    </div>
  `
})
export class AntecedentesMedicosComponent implements OnInit {
  pacientes: Paciente[] = [];
  selectedPacienteId: number | null = null;
  selectedPacienteNombre: string = '';
  antecedente: AntecedenteMedico | null = null;
  antecedenteForm: UpdateAntecedenteMedicoRequest = {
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

  onPacienteSelected(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const id = parseInt(select.value);
    if (id) {
      this.selectedPacienteId = id;
      const paciente = this.pacientes.find(p => p.id === id);
      this.selectedPacienteNombre = paciente ? `${paciente.nombre} ${paciente.apellido}` : '';
      this.loadAntecedentes(id);
    } else {
      this.selectedPacienteId = null;
      this.antecedente = null;
    }
  }

  loadAntecedentes(idPaciente: number): void {
    this.http.get<AntecedenteMedico>(`${environment.apiUrl}/antecedentesmedicos/paciente/${idPaciente}`).subscribe({
      next: (data) => {
        this.antecedente = data;
        this.antecedenteForm = {
          alergias: data.alergias || '',
          patologiasCronicas: data.patologiasCronicas || '',
          cirugiasPrevias: data.cirugiasPrevias || '',
          medicamentosActuales: data.medicamentosActuales || '',
          habitosToxicos: data.habitosToxicos || '',
          antecedentesFamiliares: data.antecedentesFamiliares || '',
          observacionesPiel: data.observacionesPiel || ''
        };
      },
      error: () => {
        this.antecedente = null;
        this.resetForm();
      }
    });
  }

  resetForm(): void {
    this.antecedenteForm = {
      alergias: '',
      patologiasCronicas: '',
      cirugiasPrevias: '',
      medicamentosActuales: '',
      habitosToxicos: '',
      antecedentesFamiliares: '',
      observacionesPiel: ''
    };
  }

  createAntecedente(): void {
    if (!this.selectedPacienteId) return;
    
    const request: CreateAntecedenteMedicoRequest = {
      idPaciente: this.selectedPacienteId,
      ...this.antecedenteForm
    };
    
    this.http.post(`${environment.apiUrl}/antecedentesmedicos`, request).subscribe({
      next: (data) => {
        this.antecedente = data as AntecedenteMedico;
        this.loadAntecedentes(this.selectedPacienteId!);
      },
      error: (err) => console.error('Error creating antecedente:', err)
    });
  }

  saveAntecedente(): void {
    if (!this.antecedente || !this.selectedPacienteId) return;
    
    this.http.put(`${environment.apiUrl}/antecedentesmedicos/${this.antecedente.id}`, this.antecedenteForm).subscribe({
      next: () => this.loadAntecedentes(this.selectedPacienteId!),
      error: (err) => console.error('Error updating antecedente:', err)
    });
  }
}
