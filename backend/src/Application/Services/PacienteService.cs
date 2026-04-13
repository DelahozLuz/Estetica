using Application.DTOs;
using Domain.Entities;
using Domain.Interfaces;

namespace Application.Services;

public class PacienteService : IPacienteService
{
    private readonly IPacienteRepository _pacienteRepository;
    private readonly IAntecedenteMedicoRepository _antecedenteRepository;

    public PacienteService(IPacienteRepository pacienteRepository, IAntecedenteMedicoRepository antecedenteRepository)
    {
        _pacienteRepository = pacienteRepository;
        _antecedenteRepository = antecedenteRepository;
    }

    public async Task<IEnumerable<PacienteDto>> GetAllPacientesAsync()
    {
        var pacientes = await _pacienteRepository.GetAllAsync();
        return pacientes.Select(MapToDto);
    }

    public async Task<PacienteDto?> GetPacienteByIdAsync(int id)
    {
        var paciente = await _pacienteRepository.GetByIdAsync(id);
        if (paciente == null) return null;
        return MapToDto(paciente);
    }

    public async Task<PacienteDto?> GetPacienteByDocumentoNumeroAsync(string documentoNumero)
    {
        var paciente = await _pacienteRepository.GetByDocumentoNumeroAsync(documentoNumero);
        if (paciente == null) return null;
        return MapToDto(paciente);
    }

    public async Task<PacienteDto?> GetPacienteByCodigoExpedienteAsync(string codigoExpediente)
    {
        var paciente = await _pacienteRepository.GetByCodigoExpedienteAsync(codigoExpediente);
        if (paciente == null) return null;
        return MapToDto(paciente);
    }

    public async Task<PacienteDto> CreatePacienteAsync(CreatePacienteRequest request)
    {
        var paciente = new Paciente
        {
            CodigoExpediente = request.CodigoExpediente,
            Nombre = request.Nombre,
            Apellido = request.Apellido,
            DocumentoTipo = request.DocumentoTipo,
            DocumentoNumero = request.DocumentoNumero,
            FechaNacimiento = request.FechaNacimiento,
            Genero = request.Genero,
            Ocupacion = request.Ocupacion,
            TelefonoMovil = request.TelefonoMovil,
            Email = request.Email,
            Direccion = request.Direccion,
            ContactoEmergencia = request.ContactoEmergencia,
            TelefonoEmergencia = request.TelefonoEmergencia,
            GrupoSanguineo = request.GrupoSanguineo,
            FechaRegistro = DateTime.Now,
            UpdatedAt = DateTime.Now
        };

        var created = await _pacienteRepository.CreateAsync(paciente);
        return MapToDto(created);
    }

    public async Task<bool> UpdatePacienteAsync(int id, UpdatePacienteRequest request)
    {
        var paciente = await _pacienteRepository.GetByIdAsync(id);
        if (paciente == null) return false;

        if (request.Nombre != null) paciente.Nombre = request.Nombre;
        if (request.Apellido != null) paciente.Apellido = request.Apellido;
        if (request.DocumentoTipo != null) paciente.DocumentoTipo = request.DocumentoTipo;
        if (request.DocumentoNumero != null) paciente.DocumentoNumero = request.DocumentoNumero;
        if (request.FechaNacimiento.HasValue) paciente.FechaNacimiento = request.FechaNacimiento.Value;
        if (request.Genero != null) paciente.Genero = request.Genero;
        if (request.Ocupacion != null) paciente.Ocupacion = request.Ocupacion;
        if (request.TelefonoMovil != null) paciente.TelefonoMovil = request.TelefonoMovil;
        if (request.Email != null) paciente.Email = request.Email;
        if (request.Direccion != null) paciente.Direccion = request.Direccion;
        if (request.ContactoEmergencia != null) paciente.ContactoEmergencia = request.ContactoEmergencia;
        if (request.TelefonoEmergencia != null) paciente.TelefonoEmergencia = request.TelefonoEmergencia;
        if (request.GrupoSanguineo != null) paciente.GrupoSanguineo = request.GrupoSanguineo;

        await _pacienteRepository.UpdateAsync(paciente);
        return true;
    }

    public async Task<bool> DeletePacienteAsync(int id)
    {
        return await _pacienteRepository.DeleteAsync(id);
    }

    private static PacienteDto MapToDto(Paciente p)
    {
        return new PacienteDto
        {
            Id = p.Id,
            CodigoExpediente = p.CodigoExpediente,
            Nombre = p.Nombre,
            Apellido = p.Apellido,
            DocumentoTipo = p.DocumentoTipo,
            DocumentoNumero = p.DocumentoNumero,
            FechaNacimiento = p.FechaNacimiento,
            Genero = p.Genero,
            Ocupacion = p.Ocupacion,
            TelefonoMovil = p.TelefonoMovil,
            Email = p.Email,
            Direccion = p.Direccion,
            ContactoEmergencia = p.ContactoEmergencia,
            TelefonoEmergencia = p.TelefonoEmergencia,
            GrupoSanguineo = p.GrupoSanguineo,
            FechaRegistro = p.FechaRegistro,
            UpdatedAt = p.UpdatedAt,
            AntecedenteMedico = p.AntecedenteMedico != null ? new AntecedenteMedicoDto
            {
                Id = p.AntecedenteMedico.Id,
                IdPaciente = p.AntecedenteMedico.IdPaciente,
                Alergias = p.AntecedenteMedico.Alergias,
                PatologiasCronicas = p.AntecedenteMedico.PatologiasCronicas,
                CirugiasPrevias = p.AntecedenteMedico.CirugiasPrevias,
                MedicamentosActuales = p.AntecedenteMedico.MedicamentosActuales,
                HabitosToxicos = p.AntecedenteMedico.HabitosToxicos,
                AntecedentesFamiliares = p.AntecedenteMedico.AntecedentesFamiliares,
                ObservacionesPiel = p.AntecedenteMedico.ObservacionesPiel
            } : null
        };
    }
}

public interface IPacienteService
{
    Task<IEnumerable<PacienteDto>> GetAllPacientesAsync();
    Task<PacienteDto?> GetPacienteByIdAsync(int id);
    Task<PacienteDto?> GetPacienteByDocumentoNumeroAsync(string documentoNumero);
    Task<PacienteDto?> GetPacienteByCodigoExpedienteAsync(string codigoExpediente);
    Task<PacienteDto> CreatePacienteAsync(CreatePacienteRequest request);
    Task<bool> UpdatePacienteAsync(int id, UpdatePacienteRequest request);
    Task<bool> DeletePacienteAsync(int id);
}

public class AntecedenteMedicoService : IAntecedenteMedicoService
{
    private readonly IAntecedenteMedicoRepository _repository;

    public AntecedenteMedicoService(IAntecedenteMedicoRepository repository)
    {
        _repository = repository;
    }

    public async Task<AntecedenteMedicoDto?> GetByPacienteIdAsync(int idPaciente)
    {
        var antecedente = await _repository.GetByPacienteIdAsync(idPaciente);
        if (antecedente == null) return null;
        return new AntecedenteMedicoDto
        {
            Id = antecedente.Id,
            IdPaciente = antecedente.IdPaciente,
            Alergias = antecedente.Alergias,
            PatologiasCronicas = antecedente.PatologiasCronicas,
            CirugiasPrevias = antecedente.CirugiasPrevias,
            MedicamentosActuales = antecedente.MedicamentosActuales,
            HabitosToxicos = antecedente.HabitosToxicos,
            AntecedentesFamiliares = antecedente.AntecedentesFamiliares,
            ObservacionesPiel = antecedente.ObservacionesPiel
        };
    }

    public async Task<AntecedenteMedicoDto> CreateAsync(CreateAntecedenteMedicoRequest request)
    {
        var antecedente = new AntecedenteMedico
        {
            IdPaciente = request.IdPaciente,
            Alergias = request.Alergias,
            PatologiasCronicas = request.PatologiasCronicas,
            CirugiasPrevias = request.CirugiasPrevias,
            MedicamentosActuales = request.MedicamentosActuales,
            HabitosToxicos = request.HabitosToxicos,
            AntecedentesFamiliares = request.AntecedentesFamiliares,
            ObservacionesPiel = request.ObservacionesPiel
        };
        var created = await _repository.CreateAsync(antecedente);
        return new AntecedenteMedicoDto
        {
            Id = created.Id,
            IdPaciente = created.IdPaciente,
            Alergias = created.Alergias,
            PatologiasCronicas = created.PatologiasCronicas,
            CirugiasPrevias = created.CirugiasPrevias,
            MedicamentosActuales = created.MedicamentosActuales,
            HabitosToxicos = created.HabitosToxicos,
            AntecedentesFamiliares = created.AntecedentesFamiliares,
            ObservacionesPiel = created.ObservacionesPiel
        };
    }

    public async Task<bool> UpdateAsync(int id, UpdateAntecedenteMedicoRequest request)
    {
        var antecedente = await _repository.GetByPacienteIdAsync(id);
        if (antecedente == null) return false;

        if (request.Alergias != null) antecedente.Alergias = request.Alergias;
        if (request.PatologiasCronicas != null) antecedente.PatologiasCronicas = request.PatologiasCronicas;
        if (request.CirugiasPrevias != null) antecedente.CirugiasPrevias = request.CirugiasPrevias;
        if (request.MedicamentosActuales != null) antecedente.MedicamentosActuales = request.MedicamentosActuales;
        if (request.HabitosToxicos != null) antecedente.HabitosToxicos = request.HabitosToxicos;
        if (request.AntecedentesFamiliares != null) antecedente.AntecedentesFamiliares = request.AntecedentesFamiliares;
        if (request.ObservacionesPiel != null) antecedente.ObservacionesPiel = request.ObservacionesPiel;

        await _repository.UpdateAsync(antecedente);
        return true;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        return await _repository.DeleteAsync(id);
    }
}

public interface IAntecedenteMedicoService
{
    Task<AntecedenteMedicoDto?> GetByPacienteIdAsync(int idPaciente);
    Task<AntecedenteMedicoDto> CreateAsync(CreateAntecedenteMedicoRequest request);
    Task<bool> UpdateAsync(int id, UpdateAntecedenteMedicoRequest request);
    Task<bool> DeleteAsync(int id);
}
