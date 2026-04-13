import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../../../environments/environment';
import { Paciente, CreatePacienteRequest, AntecedenteMedico, CreateAntecedenteMedicoRequest } from '../../../../core/models/auth.model';

@Component({
  selector: 'app-pacientes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pacientes.component.html',
  styleUrl: './pacientes.component.css'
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
