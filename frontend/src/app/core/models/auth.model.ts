export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  type?: string;
}

export interface AuthResponse {
  token: string;
  refreshToken: string;
  user: User;
}

export interface User {
  id: number;
  email: string;
  name: string;
  type: string;
}

export interface UpdateUserRequest {
  name?: string;
  type?: string;
  activeStatus?: number;
}

export interface Service {
  id: number;
  name: string;
  image?: string;
  categoryId: number;
  categoryName?: string;
  price?: string;
  isFree?: string;
  duration: string;
  description?: string;
  businessId: number;
  createdBy: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Category {
  id: number;
  name: string;
  businessId: number;
  createdBy: number;
  createdAt?: string;
  updatedAt?: string;
  services?: Service[];
}

// Pacientes
export interface Paciente {
  id: number;
  codigoExpediente: string;
  nombre: string;
  apellido: string;
  documentoTipo: string;
  documentoNumero: string;
  fechaNacimiento: string;
  genero: string;
  ocupacion?: string;
  telefonoMovil: string;
  email?: string;
  direccion?: string;
  contactoEmergencia?: string;
  telefonoEmergencia?: string;
  grupoSanguineo?: string;
  fechaRegistro: string;
  updatedAt: string;
  antecedenteMedico?: AntecedenteMedico;
}

export interface CreatePacienteRequest {
  codigoExpediente: string;
  nombre: string;
  apellido: string;
  documentoTipo: string;
  documentoNumero: string;
  fechaNacimiento: string;
  genero: string;
  ocupacion?: string;
  telefonoMovil: string;
  email?: string;
  direccion?: string;
  contactoEmergencia?: string;
  telefonoEmergencia?: string;
  grupoSanguineo?: string;
}

export interface UpdatePacienteRequest {
  nombre?: string;
  apellido?: string;
  documentoTipo?: string;
  documentoNumero?: string;
  fechaNacimiento?: string;
  genero?: string;
  ocupacion?: string;
  telefonoMovil?: string;
  email?: string;
  direccion?: string;
  contactoEmergencia?: string;
  telefonoEmergencia?: string;
  grupoSanguineo?: string;
}

// Antecedentes Médicos
export interface AntecedenteMedico {
  id: number;
  idPaciente: number;
  alergias?: string;
  patologiasCronicas?: string;
  cirugiasPrevias?: string;
  medicamentosActuales?: string;
  habitosToxicos?: string;
  antecedentesFamiliares?: string;
  observacionesPiel?: string;
}

export interface CreateAntecedenteMedicoRequest {
  idPaciente: number;
  alergias?: string;
  patologiasCronicas?: string;
  cirugiasPrevias?: string;
  medicamentosActuales?: string;
  habitosToxicos?: string;
  antecedentesFamiliares?: string;
  observacionesPiel?: string;
}

export interface UpdateAntecedenteMedicoRequest {
  alergias?: string;
  patologiasCronicas?: string;
  cirugiasPrevias?: string;
  medicamentosActuales?: string;
  habitosToxicos?: string;
  antecedentesFamiliares?: string;
  observacionesPiel?: string;
}

// Entradas Historia Clínica
export interface EntradaHistoriaClinica {
  id: number;
  idPaciente: number;
  idProfesional: number;
  nombreProfesional?: string;
  fechaHora: string;
  motivoConsulta: string;
  signosVitales?: string;
  exploracionFisica?: string;
  planTratamiento?: string;
  observacionesInternas?: string;
  registrosFotograficos?: RegistroFotografico[];
}

export interface CreateEntradaHistoriaClinicaRequest {
  idPaciente: number;
  idProfesional: number;
  motivoConsulta: string;
  signosVitales?: string;
  exploracionFisica?: string;
  planTratamiento?: string;
  observacionesInternas?: string;
}

export interface UpdateEntradaHistoriaClinicaRequest {
  motivoConsulta?: string;
  signosVitales?: string;
  exploracionFisica?: string;
  planTratamiento?: string;
  observacionesInternas?: string;
}

// Registro Fotográfico
export interface RegistroFotografico {
  id: number;
  idPaciente: number;
  idEntrada?: number;
  urlFoto: string;
  etiqueta: string;
  zonaCuerpo?: string;
  fechaSubida: string;
}

export interface CreateRegistroFotograficoRequest {
  idPaciente: number;
  idEntrada?: number | null;
  urlFoto: string;
  etiqueta?: string;
  zonaCuerpo?: string;
}

export interface UpdateRegistroFotograficoRequest {
  urlFoto?: string;
  etiqueta?: string;
  zonaCuerpo?: string;
}