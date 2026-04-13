import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { environment } from '@env/environment';
import { 
  AntecedenteMedico, 
  CreateAntecedenteMedicoRequest, 
  UpdateAntecedenteMedicoRequest,
  Paciente 
} from '@core/models/auth.model';

@Component({
  selector: 'app-antecedentes-medicos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './antecedentes-medicos.component.html',
  styleUrls: ['./antecedentes-medicos.component.css']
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