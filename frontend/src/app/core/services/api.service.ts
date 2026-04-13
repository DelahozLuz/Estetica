import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { 
  Service, 
  Category, 
  Paciente, 
  CreatePacienteRequest, 
  UpdatePacienteRequest,
  AntecedenteMedico,
  CreateAntecedenteMedicoRequest,
  UpdateAntecedenteMedicoRequest,
  EntradaHistoriaClinica,
  CreateEntradaHistoriaClinicaRequest,
  UpdateEntradaHistoriaClinicaRequest,
  RegistroFotografico,
  CreateRegistroFotograficoRequest,
  UpdateRegistroFotograficoRequest
} from '../models/auth.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // Services
  getServices(): Observable<Service[]> {
    return this.http.get<Service[]>(`${this.apiUrl}/services`);
  }

  getServiceById(id: number): Observable<Service> {
    return this.http.get<Service>(`${this.apiUrl}/services/${id}`);
  }

  getServicesByBusiness(businessId: number): Observable<Service[]> {
    return this.http.get<Service[]>(`${this.apiUrl}/services/business/${businessId}`);
  }

  createService(service: any): Observable<Service> {
    return this.http.post<Service>(`${this.apiUrl}/services`, service);
  }

  updateService(id: number, service: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/services/${id}`, service);
  }

  deleteService(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/services/${id}`);
  }

  // Categories
  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.apiUrl}/categories`);
  }

  getCategoryById(id: number): Observable<Category> {
    return this.http.get<Category>(`${this.apiUrl}/categories/${id}`);
  }

  getCategoriesByBusiness(businessId: number): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.apiUrl}/categories/business/${businessId}`);
  }

  createCategory(category: any): Observable<Category> {
    return this.http.post<Category>(`${this.apiUrl}/categories`, category);
  }

  updateCategory(id: number, category: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/categories/${id}`, category);
  }

  deleteCategory(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/categories/${id}`);
  }

  // Pacientes
  getPacientes(): Observable<Paciente[]> {
    return this.http.get<Paciente[]>(`${this.apiUrl}/pacientes`);
  }

  getPacienteById(id: number): Observable<Paciente> {
    return this.http.get<Paciente>(`${this.apiUrl}/pacientes/${id}`);
  }

  getPacienteByDocumento(documentoNumero: string): Observable<Paciente> {
    return this.http.get<Paciente>(`${this.apiUrl}/pacientes/documento/${documentoNumero}`);
  }

  getPacienteByExpediente(codigoExpediente: string): Observable<Paciente> {
    return this.http.get<Paciente>(`${this.apiUrl}/pacientes/expediente/${codigoExpediente}`);
  }

  createPaciente(paciente: CreatePacienteRequest): Observable<Paciente> {
    return this.http.post<Paciente>(`${this.apiUrl}/pacientes`, paciente);
  }

  updatePaciente(id: number, paciente: UpdatePacienteRequest): Observable<any> {
    return this.http.put(`${this.apiUrl}/pacientes/${id}`, paciente);
  }

  deletePaciente(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/pacientes/${id}`);
  }

  // Antecedentes Médicos
  getAntecedentesByPaciente(idPaciente: number): Observable<AntecedenteMedico> {
    return this.http.get<AntecedenteMedico>(`${this.apiUrl}/antecedentesmedicos/paciente/${idPaciente}`);
  }

  createAntecedente(antecedente: CreateAntecedenteMedicoRequest): Observable<AntecedenteMedico> {
    return this.http.post<AntecedenteMedico>(`${this.apiUrl}/antecedentesmedicos`, antecedente);
  }

  updateAntecedente(id: number, antecedente: UpdateAntecedenteMedicoRequest): Observable<any> {
    return this.http.put(`${this.apiUrl}/antecedentesmedicos/${id}`, antecedente);
  }

  deleteAntecedente(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/antecedentesmedicos/${id}`);
  }

  // Entradas Historia Clínica
  getEntradasByPaciente(idPaciente: number): Observable<EntradaHistoriaClinica[]> {
    return this.http.get<EntradaHistoriaClinica[]>(`${this.apiUrl}/entradashistoriaclinica/paciente/${idPaciente}`);
  }

  getEntradaById(id: number): Observable<EntradaHistoriaClinica> {
    return this.http.get<EntradaHistoriaClinica>(`${this.apiUrl}/entradashistoriaclinica/${id}`);
  }

  createEntrada(entrada: CreateEntradaHistoriaClinicaRequest): Observable<EntradaHistoriaClinica> {
    return this.http.post<EntradaHistoriaClinica>(`${this.apiUrl}/entradashistoriaclinica`, entrada);
  }

  updateEntrada(id: number, entrada: UpdateEntradaHistoriaClinicaRequest): Observable<any> {
    return this.http.put(`${this.apiUrl}/entradashistoriaclinica/${id}`, entrada);
  }

  deleteEntrada(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/entradashistoriaclinica/${id}`);
  }

  // Registros Fotográficos
  getFotosByPaciente(idPaciente: number): Observable<RegistroFotografico[]> {
    return this.http.get<RegistroFotografico[]>(`${this.apiUrl}/registrosfotograficos/paciente/${idPaciente}`);
  }

  getFotosByEntrada(idEntrada: number): Observable<RegistroFotografico[]> {
    return this.http.get<RegistroFotografico[]>(`${this.apiUrl}/registrosfotograficos/entrada/${idEntrada}`);
  }

  getFotoById(id: number): Observable<RegistroFotografico> {
    return this.http.get<RegistroFotografico>(`${this.apiUrl}/registrosfotograficos/${id}`);
  }

  createFoto(foto: CreateRegistroFotograficoRequest): Observable<RegistroFotografico> {
    return this.http.post<RegistroFotografico>(`${this.apiUrl}/registrosfotograficos`, foto);
  }

  updateFoto(id: number, foto: UpdateRegistroFotograficoRequest): Observable<any> {
    return this.http.put(`${this.apiUrl}/registrosfotograficos/${id}`, foto);
  }

  deleteFoto(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/registrosfotograficos/${id}`);
  }
}