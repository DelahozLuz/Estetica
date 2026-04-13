import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { environment } from '@env/environment';
import { 
  RegistroFotografico, 
  CreateRegistroFotograficoRequest, 
  UpdateRegistroFotograficoRequest,
  Paciente,
  EntradaHistoriaClinica
} from '@core/models/auth.model';

@Component({
  selector: 'app-registros-fotograficos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registros-fotograficos.component.html',
  styleUrls: ['./registros-fotograficos.component.css']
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