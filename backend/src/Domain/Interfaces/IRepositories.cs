using Domain.Entities;

namespace Domain.Interfaces;

public interface IUserRepository
{
    Task<User?> GetByEmailAsync(string email);
    Task<User?> GetByIdAsync(ulong id);
    Task<IEnumerable<User>> GetAllAsync();
    Task<User> CreateAsync(User user);
    Task<User> UpdateAsync(User user);
    Task<bool> DeleteAsync(ulong id);
    Task<bool> EmailExistsAsync(string email);
}

public interface ITokenService
{
    string GenerateToken(User user);
    string GenerateRefreshToken();
    bool ValidateToken(string token);
    int? GetUserIdFromToken(string token);
}

public interface IPasswordService
{
    string HashPassword(string password);
    bool VerifyPassword(string password, string hash);
}

public interface IServiceRepository
{
    Task<IEnumerable<Service>> GetAllAsync();
    Task<Service?> GetByIdAsync(ulong id);
    Task<IEnumerable<Service>> GetByBusinessIdAsync(ulong businessId);
    Task<IEnumerable<Service>> GetByCategoryIdAsync(ulong categoryId);
    Task<Service> CreateAsync(Service service);
    Task<Service> UpdateAsync(Service service);
    Task<bool> DeleteAsync(ulong id);
}

public interface ICategoryRepository
{
    Task<IEnumerable<Category>> GetAllAsync();
    Task<Category?> GetByIdAsync(ulong id);
    Task<IEnumerable<Category>> GetByBusinessIdAsync(ulong businessId);
    Task<Category> CreateAsync(Category category);
    Task<Category> UpdateAsync(Category category);
    Task<bool> DeleteAsync(ulong id);
}

public interface IPacienteRepository
{
    Task<IEnumerable<Paciente>> GetAllAsync();
    Task<Paciente?> GetByIdAsync(int id);
    Task<Paciente?> GetByDocumentoNumeroAsync(string documentoNumero);
    Task<Paciente?> GetByCodigoExpedienteAsync(string codigoExpediente);
    Task<Paciente> CreateAsync(Paciente paciente);
    Task<Paciente> UpdateAsync(Paciente paciente);
    Task<bool> DeleteAsync(int id);
}

public interface IAntecedenteMedicoRepository
{
    Task<AntecedenteMedico?> GetByPacienteIdAsync(int idPaciente);
    Task<AntecedenteMedico> CreateAsync(AntecedenteMedico antecedente);
    Task<AntecedenteMedico> UpdateAsync(AntecedenteMedico antecedente);
    Task<bool> DeleteAsync(int id);
}

public interface IEntradaHistoriaClinicaRepository
{
    Task<IEnumerable<EntradaHistoriaClinica>> GetByPacienteIdAsync(int idPaciente);
    Task<EntradaHistoriaClinica?> GetByIdAsync(int id);
    Task<EntradaHistoriaClinica> CreateAsync(EntradaHistoriaClinica entrada);
    Task<EntradaHistoriaClinica> UpdateAsync(EntradaHistoriaClinica entrada);
    Task<bool> DeleteAsync(int id);
}

public interface IRegistroFotograficoRepository
{
    Task<IEnumerable<RegistroFotografico>> GetByPacienteIdAsync(int idPaciente);
    Task<IEnumerable<RegistroFotografico>> GetByEntradaIdAsync(int idEntrada);
    Task<RegistroFotografico?> GetByIdAsync(int id);
    Task<RegistroFotografico> CreateAsync(RegistroFotografico registro);
    Task<RegistroFotografico> UpdateAsync(RegistroFotografico registro);
    Task<bool> DeleteAsync(int id);
}