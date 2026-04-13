using Application.DTOs;
using Domain.Entities;
using Domain.Interfaces;

namespace Application.Services;

public class ServiceService : IServiceService
{
    private readonly IServiceRepository _serviceRepository;

    public ServiceService(IServiceRepository serviceRepository)
    {
        _serviceRepository = serviceRepository;
    }

    public async Task<IEnumerable<ServiceDto>> GetAllServicesAsync()
    {
        var services = await _serviceRepository.GetAllAsync();
        return services.Select(s => new ServiceDto
        {
            Id = s.Id,
            Name = s.Name,
            Image = s.Image,
            CategoryId = s.CategoryId,
            CategoryName = s.Category?.Name,
            Price = s.Price,
            IsFree = s.IsFree,
            Duration = s.Duration,
            Description = s.Description,
            BusinessId = s.BusinessId,
            CreatedBy = s.CreatedBy,
            CreatedAt = s.CreatedAt,
            UpdatedAt = s.UpdatedAt
        });
    }

    public async Task<ServiceDto?> GetServiceByIdAsync(ulong id)
    {
        var service = await _serviceRepository.GetByIdAsync(id);
        if (service == null) return null;
        
        return new ServiceDto
        {
            Id = service.Id,
            Name = service.Name,
            Image = service.Image,
            CategoryId = service.CategoryId,
            CategoryName = service.Category?.Name,
            Price = service.Price,
            IsFree = service.IsFree,
            Duration = service.Duration,
            Description = service.Description,
            BusinessId = service.BusinessId,
            CreatedBy = service.CreatedBy,
            CreatedAt = service.CreatedAt,
            UpdatedAt = service.UpdatedAt
        };
    }

    public async Task<IEnumerable<ServiceDto>> GetServicesByBusinessIdAsync(ulong businessId)
    {
        var services = await _serviceRepository.GetByBusinessIdAsync(businessId);
        return services.Select(s => new ServiceDto
        {
            Id = s.Id,
            Name = s.Name,
            Image = s.Image,
            CategoryId = s.CategoryId,
            CategoryName = s.Category?.Name,
            Price = s.Price,
            IsFree = s.IsFree,
            Duration = s.Duration,
            Description = s.Description,
            BusinessId = s.BusinessId,
            CreatedBy = s.CreatedBy,
            CreatedAt = s.CreatedAt,
            UpdatedAt = s.UpdatedAt
        });
    }

    public async Task<ServiceDto> CreateServiceAsync(CreateServiceRequest request)
    {
        var service = new Service
        {
            Name = request.Name,
            Image = request.Image,
            CategoryId = request.CategoryId,
            Price = request.Price,
            IsFree = request.IsFree,
            Duration = request.Duration,
            Description = request.Description,
            BusinessId = request.BusinessId,
            CreatedBy = request.CreatedBy
        };
        
        var created = await _serviceRepository.CreateAsync(service);
        
        return new ServiceDto
        {
            Id = created.Id,
            Name = created.Name,
            Image = created.Image,
            CategoryId = created.CategoryId,
            Price = created.Price,
            IsFree = created.IsFree,
            Duration = created.Duration,
            Description = created.Description,
            BusinessId = created.BusinessId,
            CreatedBy = created.CreatedBy,
            CreatedAt = created.CreatedAt
        };
    }

    public async Task<bool> UpdateServiceAsync(ulong id, UpdateServiceRequest request)
    {
        var service = await _serviceRepository.GetByIdAsync(id);
        if (service == null) return false;
        
        if (!string.IsNullOrEmpty(request.Name)) service.Name = request.Name;
        if (request.Image != null) service.Image = request.Image;
        if (request.CategoryId.HasValue) service.CategoryId = request.CategoryId.Value;
        if (request.Price != null) service.Price = request.Price;
        if (request.IsFree != null) service.IsFree = request.IsFree;
        if (!string.IsNullOrEmpty(request.Duration)) service.Duration = request.Duration;
        if (request.Description != null) service.Description = request.Description;
        
        await _serviceRepository.UpdateAsync(service);
        return true;
    }

    public async Task<bool> DeleteServiceAsync(ulong id)
    {
        return await _serviceRepository.DeleteAsync(id);
    }
}

public interface IServiceService
{
    Task<IEnumerable<ServiceDto>> GetAllServicesAsync();
    Task<ServiceDto?> GetServiceByIdAsync(ulong id);
    Task<IEnumerable<ServiceDto>> GetServicesByBusinessIdAsync(ulong businessId);
    Task<ServiceDto> CreateServiceAsync(CreateServiceRequest request);
    Task<bool> UpdateServiceAsync(ulong id, UpdateServiceRequest request);
    Task<bool> DeleteServiceAsync(ulong id);
}