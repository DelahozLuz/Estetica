using Domain.Entities;
using Domain.Interfaces;
using Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Repositories;

public class PacienteRepository : IPacienteRepository
{
    private readonly ApplicationDbContext _context;

    public PacienteRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<Paciente>> GetAllAsync()
    {
        return await _context.Pacientes
            .Include(p => p.AntecedenteMedico)
            .ToListAsync();
    }

    public async Task<Paciente?> GetByIdAsync(int id)
    {
        return await _context.Pacientes
            .Include(p => p.AntecedenteMedico)
            .FirstOrDefaultAsync(p => p.Id == id);
    }

    public async Task<Paciente?> GetByDocumentoNumeroAsync(string documentoNumero)
    {
        return await _context.Pacientes
            .FirstOrDefaultAsync(p => p.DocumentoNumero == documentoNumero);
    }

    public async Task<Paciente?> GetByCodigoExpedienteAsync(string codigoExpediente)
    {
        return await _context.Pacientes
            .FirstOrDefaultAsync(p => p.CodigoExpediente == codigoExpediente);
    }

    public async Task<Paciente> CreateAsync(Paciente paciente)
    {
        _context.Pacientes.Add(paciente);
        await _context.SaveChangesAsync();
        return paciente;
    }

    public async Task<Paciente> UpdateAsync(Paciente paciente)
    {
        paciente.UpdatedAt = DateTime.UtcNow;
        _context.Pacientes.Update(paciente);
        await _context.SaveChangesAsync();
        return paciente;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var paciente = await _context.Pacientes.FindAsync(id);
        if (paciente == null) return false;
        
        _context.Pacientes.Remove(paciente);
        await _context.SaveChangesAsync();
        return true;
    }
}

public class AntecedenteMedicoRepository : IAntecedenteMedicoRepository
{
    private readonly ApplicationDbContext _context;

    public AntecedenteMedicoRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<AntecedenteMedico?> GetByPacienteIdAsync(int idPaciente)
    {
        return await _context.AntecedentesMedicos
            .FirstOrDefaultAsync(a => a.IdPaciente == idPaciente);
    }

    public async Task<AntecedenteMedico> CreateAsync(AntecedenteMedico antecedente)
    {
        _context.AntecedentesMedicos.Add(antecedente);
        await _context.SaveChangesAsync();
        return antecedente;
    }

    public async Task<AntecedenteMedico> UpdateAsync(AntecedenteMedico antecedente)
    {
        _context.AntecedentesMedicos.Update(antecedente);
        await _context.SaveChangesAsync();
        return antecedente;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var antecedente = await _context.AntecedentesMedicos.FindAsync(id);
        if (antecedente == null) return false;
        
        _context.AntecedentesMedicos.Remove(antecedente);
        await _context.SaveChangesAsync();
        return true;
    }
}

public class EntradaHistoriaClinicaRepository : IEntradaHistoriaClinicaRepository
{
    private readonly ApplicationDbContext _context;

    public EntradaHistoriaClinicaRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<EntradaHistoriaClinica>> GetByPacienteIdAsync(int idPaciente)
    {
        return await _context.EntradasHistoriaClinica
            .Include(e => e.Profesional)
            .Include(e => e.RegistrosFotograficos)
            .Where(e => e.IdPaciente == idPaciente)
            .OrderByDescending(e => e.FechaHora)
            .ToListAsync();
    }

    public async Task<EntradaHistoriaClinica?> GetByIdAsync(int id)
    {
        return await _context.EntradasHistoriaClinica
            .Include(e => e.Profesional)
            .Include(e => e.RegistrosFotograficos)
            .FirstOrDefaultAsync(e => e.Id == id);
    }

    public async Task<EntradaHistoriaClinica> CreateAsync(EntradaHistoriaClinica entrada)
    {
        _context.EntradasHistoriaClinica.Add(entrada);
        await _context.SaveChangesAsync();
        return entrada;
    }

    public async Task<EntradaHistoriaClinica> UpdateAsync(EntradaHistoriaClinica entrada)
    {
        _context.EntradasHistoriaClinica.Update(entrada);
        await _context.SaveChangesAsync();
        return entrada;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var entrada = await _context.EntradasHistoriaClinica.FindAsync(id);
        if (entrada == null) return false;
        
        _context.EntradasHistoriaClinica.Remove(entrada);
        await _context.SaveChangesAsync();
        return true;
    }
}

public class RegistroFotograficoRepository : IRegistroFotograficoRepository
{
    private readonly ApplicationDbContext _context;

    public RegistroFotograficoRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<RegistroFotografico>> GetByPacienteIdAsync(int idPaciente)
    {
        return await _context.RegistrosFotograficos
            .Where(r => r.IdPaciente == idPaciente)
            .OrderByDescending(r => r.FechaSubida)
            .ToListAsync();
    }

    public async Task<IEnumerable<RegistroFotografico>> GetByEntradaIdAsync(int idEntrada)
    {
        return await _context.RegistrosFotograficos
            .Where(r => r.IdEntrada == idEntrada)
            .OrderByDescending(r => r.FechaSubida)
            .ToListAsync();
    }

    public async Task<RegistroFotografico?> GetByIdAsync(int id)
    {
        return await _context.RegistrosFotograficos.FindAsync(id);
    }

    public async Task<RegistroFotografico> CreateAsync(RegistroFotografico registro)
    {
        _context.RegistrosFotograficos.Add(registro);
        await _context.SaveChangesAsync();
        return registro;
    }

    public async Task<RegistroFotografico> UpdateAsync(RegistroFotografico registro)
    {
        _context.RegistrosFotograficos.Update(registro);
        await _context.SaveChangesAsync();
        return registro;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var registro = await _context.RegistrosFotograficos.FindAsync(id);
        if (registro == null) return false;
        
        _context.RegistrosFotograficos.Remove(registro);
        await _context.SaveChangesAsync();
        return true;
    }
}
