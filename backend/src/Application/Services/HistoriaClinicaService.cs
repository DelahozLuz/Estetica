using Application.DTOs;
using Domain.Entities;
using Domain.Interfaces;

namespace Application.Services;

public class EntradaHistoriaClinicaService : IEntradaHistoriaClinicaService
{
    private readonly IEntradaHistoriaClinicaRepository _repository;

    public EntradaHistoriaClinicaService(IEntradaHistoriaClinicaRepository repository)
    {
        _repository = repository;
    }

    public async Task<IEnumerable<EntradaHistoriaClinicaDto>> GetByPacienteIdAsync(int idPaciente)
    {
        var entradas = await _repository.GetByPacienteIdAsync(idPaciente);
        return entradas.Select(MapToDto);
    }

    public async Task<EntradaHistoriaClinicaDto?> GetByIdAsync(int id)
    {
        var entrada = await _repository.GetByIdAsync(id);
        if (entrada == null) return null;
        return MapToDto(entrada);
    }

    public async Task<EntradaHistoriaClinicaDto> CreateAsync(CreateEntradaHistoriaClinicaRequest request)
    {
        var entrada = new EntradaHistoriaClinica
        {
            IdPaciente = request.IdPaciente,
            IdProfesional = request.IdProfesional,
            MotivoConsulta = request.MotivoConsulta,
            SignosVitales = string.IsNullOrWhiteSpace(request.SignosVitales) ? null : request.SignosVitales,
            ExploracionFisica = request.ExploracionFisica,
            PlanTratamiento = request.PlanTratamiento,
            ObservacionesInternas = request.ObservacionesInternas,
            FechaHora = DateTime.Now
        };
        var created = await _repository.CreateAsync(entrada);
        return MapToDto(created);
    }

    public async Task<bool> UpdateAsync(int id, UpdateEntradaHistoriaClinicaRequest request)
    {
        var entrada = await _repository.GetByIdAsync(id);
        if (entrada == null) return false;

        if (request.MotivoConsulta != null) entrada.MotivoConsulta = request.MotivoConsulta;
        if (request.SignosVitales != null) entrada.SignosVitales = string.IsNullOrWhiteSpace(request.SignosVitales) ? null : request.SignosVitales;
        if (request.ExploracionFisica != null) entrada.ExploracionFisica = request.ExploracionFisica;
        if (request.PlanTratamiento != null) entrada.PlanTratamiento = request.PlanTratamiento;
        if (request.ObservacionesInternas != null) entrada.ObservacionesInternas = request.ObservacionesInternas;

        await _repository.UpdateAsync(entrada);
        return true;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        return await _repository.DeleteAsync(id);
    }

    private static EntradaHistoriaClinicaDto MapToDto(EntradaHistoriaClinica e)
    {
        return new EntradaHistoriaClinicaDto
        {
            Id = e.Id,
            IdPaciente = e.IdPaciente,
            IdProfesional = e.IdProfesional,
            NombreProfesional = e.Profesional?.Name,
            FechaHora = e.FechaHora,
            MotivoConsulta = e.MotivoConsulta,
            SignosVitales = e.SignosVitales,
            ExploracionFisica = e.ExploracionFisica,
            PlanTratamiento = e.PlanTratamiento,
            ObservacionesInternas = e.ObservacionesInternas,
            RegistrosFotograficos = e.RegistrosFotograficos?.Select(r => new RegistroFotograficoDto
            {
                Id = r.Id,
                IdPaciente = r.IdPaciente,
                IdEntrada = r.IdEntrada,
                UrlFoto = r.UrlFoto,
                Etiqueta = r.Etiqueta,
                ZonaCuerpo = r.ZonaCuerpo,
                FechaSubida = r.FechaSubida
            }).ToList()
        };
    }
}

public interface IEntradaHistoriaClinicaService
{
    Task<IEnumerable<EntradaHistoriaClinicaDto>> GetByPacienteIdAsync(int idPaciente);
    Task<EntradaHistoriaClinicaDto?> GetByIdAsync(int id);
    Task<EntradaHistoriaClinicaDto> CreateAsync(CreateEntradaHistoriaClinicaRequest request);
    Task<bool> UpdateAsync(int id, UpdateEntradaHistoriaClinicaRequest request);
    Task<bool> DeleteAsync(int id);
}

public class RegistroFotograficoService : IRegistroFotograficoService
{
    private readonly IRegistroFotograficoRepository _repository;

    public RegistroFotograficoService(IRegistroFotograficoRepository repository)
    {
        _repository = repository;
    }

    public async Task<IEnumerable<RegistroFotograficoDto>> GetByPacienteIdAsync(int idPaciente)
    {
        var registros = await _repository.GetByPacienteIdAsync(idPaciente);
        return registros.Select(MapToDto);
    }

    public async Task<IEnumerable<RegistroFotograficoDto>> GetByEntradaIdAsync(int idEntrada)
    {
        var registros = await _repository.GetByEntradaIdAsync(idEntrada);
        return registros.Select(MapToDto);
    }

    public async Task<RegistroFotograficoDto?> GetByIdAsync(int id)
    {
        var registro = await _repository.GetByIdAsync(id);
        if (registro == null) return null;
        return MapToDto(registro);
    }

    public async Task<RegistroFotograficoDto> CreateAsync(CreateRegistroFotograficoRequest request)
    {
        var registro = new RegistroFotografico
        {
            IdPaciente = request.IdPaciente,
            IdEntrada = request.IdEntrada,
            UrlFoto = request.UrlFoto,
            Etiqueta = request.Etiqueta ?? "Evolucion",
            ZonaCuerpo = request.ZonaCuerpo,
            FechaSubida = DateTime.Now
        };
        var created = await _repository.CreateAsync(registro);
        return MapToDto(created);
    }

    public async Task<bool> UpdateAsync(int id, UpdateRegistroFotograficoRequest request)
    {
        var registro = await _repository.GetByIdAsync(id);
        if (registro == null) return false;

        if (request.UrlFoto != null) registro.UrlFoto = request.UrlFoto;
        if (request.Etiqueta != null) registro.Etiqueta = request.Etiqueta;
        if (request.ZonaCuerpo != null) registro.ZonaCuerpo = request.ZonaCuerpo;

        await _repository.UpdateAsync(registro);
        return true;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        return await _repository.DeleteAsync(id);
    }

    private static RegistroFotograficoDto MapToDto(RegistroFotografico r)
    {
        return new RegistroFotograficoDto
        {
            Id = r.Id,
            IdPaciente = r.IdPaciente,
            IdEntrada = r.IdEntrada,
            UrlFoto = r.UrlFoto,
            Etiqueta = r.Etiqueta,
            ZonaCuerpo = r.ZonaCuerpo,
            FechaSubida = r.FechaSubida
        };
    }
}

public interface IRegistroFotograficoService
{
    Task<IEnumerable<RegistroFotograficoDto>> GetByPacienteIdAsync(int idPaciente);
    Task<IEnumerable<RegistroFotograficoDto>> GetByEntradaIdAsync(int idEntrada);
    Task<RegistroFotograficoDto?> GetByIdAsync(int id);
    Task<RegistroFotograficoDto> CreateAsync(CreateRegistroFotograficoRequest request);
    Task<bool> UpdateAsync(int id, UpdateRegistroFotograficoRequest request);
    Task<bool> DeleteAsync(int id);
}
