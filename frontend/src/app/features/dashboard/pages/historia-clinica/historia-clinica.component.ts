import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { environment } from '@env/environment';
import { 
  EntradaHistoriaClinica, 
  CreateEntradaHistoriaClinicaRequest, 
  UpdateEntradaHistoriaClinicaRequest,
  Paciente 
} from '@core/models/auth.model';

@Component({
  selector: 'app-historia-clinica',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './historia-clinica.component.html',
  styleUrls: ['./historia-clinica.component.css']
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