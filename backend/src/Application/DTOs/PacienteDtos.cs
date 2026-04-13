namespace Application.DTOs;

public class PacienteDto
{
    public int Id { get; set; }
    public string CodigoExpediente { get; set; } = string.Empty;
    public string Nombre { get; set; } = string.Empty;
    public string Apellido { get; set; } = string.Empty;
    public string DocumentoTipo { get; set; } = string.Empty;
    public string DocumentoNumero { get; set; } = string.Empty;
    public DateTime FechaNacimiento { get; set; }
    public string Genero { get; set; } = string.Empty;
    public string? Ocupacion { get; set; }
    public string TelefonoMovil { get; set; } = string.Empty;
    public string? Email { get; set; }
    public string? Direccion { get; set; }
    public string? ContactoEmergencia { get; set; }
    public string? TelefonoEmergencia { get; set; }
    public string? GrupoSanguineo { get; set; }
    public DateTime FechaRegistro { get; set; }
    public DateTime UpdatedAt { get; set; }
    public AntecedenteMedicoDto? AntecedenteMedico { get; set; }
}

public class CreatePacienteRequest
{
    public string CodigoExpediente { get; set; } = string.Empty;
    public string Nombre { get; set; } = string.Empty;
    public string Apellido { get; set; } = string.Empty;
    public string DocumentoTipo { get; set; } = string.Empty;
    public string DocumentoNumero { get; set; } = string.Empty;
    public DateTime FechaNacimiento { get; set; }
    public string Genero { get; set; } = string.Empty;
    public string? Ocupacion { get; set; }
    public string TelefonoMovil { get; set; } = string.Empty;
    public string? Email { get; set; }
    public string? Direccion { get; set; }
    public string? ContactoEmergencia { get; set; }
    public string? TelefonoEmergencia { get; set; }
    public string? GrupoSanguineo { get; set; }
}

public class UpdatePacienteRequest
{
    public string? Nombre { get; set; }
    public string? Apellido { get; set; }
    public string? DocumentoTipo { get; set; }
    public string? DocumentoNumero { get; set; }
    public DateTime? FechaNacimiento { get; set; }
    public string? Genero { get; set; }
    public string? Ocupacion { get; set; }
    public string? TelefonoMovil { get; set; }
    public string? Email { get; set; }
    public string? Direccion { get; set; }
    public string? ContactoEmergencia { get; set; }
    public string? TelefonoEmergencia { get; set; }
    public string? GrupoSanguineo { get; set; }
}

public class AntecedenteMedicoDto
{
    public int Id { get; set; }
    public int IdPaciente { get; set; }
    public string? Alergias { get; set; }
    public string? PatologiasCronicas { get; set; }
    public string? CirugiasPrevias { get; set; }
    public string? MedicamentosActuales { get; set; }
    public string? HabitosToxicos { get; set; }
    public string? AntecedentesFamiliares { get; set; }
    public string? ObservacionesPiel { get; set; }
}

public class CreateAntecedenteMedicoRequest
{
    public int IdPaciente { get; set; }
    public string? Alergias { get; set; }
    public string? PatologiasCronicas { get; set; }
    public string? CirugiasPrevias { get; set; }
    public string? MedicamentosActuales { get; set; }
    public string? HabitosToxicos { get; set; }
    public string? AntecedentesFamiliares { get; set; }
    public string? ObservacionesPiel { get; set; }
}

public class UpdateAntecedenteMedicoRequest
{
    public string? Alergias { get; set; }
    public string? PatologiasCronicas { get; set; }
    public string? CirugiasPrevias { get; set; }
    public string? MedicamentosActuales { get; set; }
    public string? HabitosToxicos { get; set; }
    public string? AntecedentesFamiliares { get; set; }
    public string? ObservacionesPiel { get; set; }
}

public class EntradaHistoriaClinicaDto
{
    public int Id { get; set; }
    public int IdPaciente { get; set; }
    public ulong IdProfesional { get; set; }
    public string? NombreProfesional { get; set; }
    public DateTime FechaHora { get; set; }
    public string MotivoConsulta { get; set; } = string.Empty;
    public string? SignosVitales { get; set; }
    public string? ExploracionFisica { get; set; }
    public string? PlanTratamiento { get; set; }
    public string? ObservacionesInternas { get; set; }
    public List<RegistroFotograficoDto>? RegistrosFotograficos { get; set; }
}

public class CreateEntradaHistoriaClinicaRequest
{
    public int IdPaciente { get; set; }
    public ulong IdProfesional { get; set; }
    public string MotivoConsulta { get; set; } = string.Empty;
    public string? SignosVitales { get; set; }
    public string? ExploracionFisica { get; set; }
    public string? PlanTratamiento { get; set; }
    public string? ObservacionesInternas { get; set; }
}

public class UpdateEntradaHistoriaClinicaRequest
{
    public string? MotivoConsulta { get; set; }
    public string? SignosVitales { get; set; }
    public string? ExploracionFisica { get; set; }
    public string? PlanTratamiento { get; set; }
    public string? ObservacionesInternas { get; set; }
}

public class RegistroFotograficoDto
{
    public int Id { get; set; }
    public int IdPaciente { get; set; }
    public int? IdEntrada { get; set; }
    public string UrlFoto { get; set; } = string.Empty;
    public string Etiqueta { get; set; } = "Evolucion";
    public string? ZonaCuerpo { get; set; }
    public DateTime FechaSubida { get; set; }
}

public class CreateRegistroFotograficoRequest
{
    public int IdPaciente { get; set; }
    public int? IdEntrada { get; set; }
    public string UrlFoto { get; set; } = string.Empty;
    public string? Etiqueta { get; set; }
    public string? ZonaCuerpo { get; set; }
}

public class UpdateRegistroFotograficoRequest
{
    public string? UrlFoto { get; set; }
    public string? Etiqueta { get; set; }
    public string? ZonaCuerpo { get; set; }
}
