using Application.DTOs;
using Domain.Entities;
using Domain.Interfaces;

namespace Application.Services;

public class CategoryService : ICategoryService
{
    private readonly ICategoryRepository _categoryRepository;

    public CategoryService(ICategoryRepository categoryRepository)
    {
        _categoryRepository = categoryRepository;
    }

    public async Task<IEnumerable<CategoryDto>> GetAllCategoriesAsync()
    {
        var categories = await _categoryRepository.GetAllAsync();
        return categories.Select(c => new CategoryDto
        {
            Id = c.Id,
            Name = c.Name,
            BusinessId = c.BusinessId,
            CreatedBy = c.CreatedBy,
            CreatedAt = c.CreatedAt,
            UpdatedAt = c.UpdatedAt,
            Services = c.Services?.Select(s => new ServiceDto
            {
                Id = s.Id,
                Name = s.Name,
                Image = s.Image,
                CategoryId = s.CategoryId,
                Price = s.Price,
                IsFree = s.IsFree,
                Duration = s.Duration,
                Description = s.Description,
                BusinessId = s.BusinessId,
                CreatedBy = s.CreatedBy,
                CreatedAt = s.CreatedAt,
                UpdatedAt = s.UpdatedAt
            }).ToList()
        });
    }

    public async Task<CategoryDto?> GetCategoryByIdAsync(ulong id)
    {
        var category = await _categoryRepository.GetByIdAsync(id);
        if (category == null) return null;
        
        return new CategoryDto
        {
            Id = category.Id,
            Name = category.Name,
            BusinessId = category.BusinessId,
            CreatedBy = category.CreatedBy,
            CreatedAt = category.CreatedAt,
            UpdatedAt = category.UpdatedAt,
            Services = category.Services?.Select(s => new ServiceDto
            {
                Id = s.Id,
                Name = s.Name,
                Image = s.Image,
                CategoryId = s.CategoryId,
                Price = s.Price,
                IsFree = s.IsFree,
                Duration = s.Duration,
                Description = s.Description,
                BusinessId = s.BusinessId,
                CreatedBy = s.CreatedBy,
                CreatedAt = s.CreatedAt,
                UpdatedAt = s.UpdatedAt
            }).ToList()
        };
    }

    public async Task<IEnumerable<CategoryDto>> GetCategoriesByBusinessIdAsync(ulong businessId)
    {
        var categories = await _categoryRepository.GetByBusinessIdAsync(businessId);
        return categories.Select(c => new CategoryDto
        {
            Id = c.Id,
            Name = c.Name,
            BusinessId = c.BusinessId,
            CreatedBy = c.CreatedBy,
            CreatedAt = c.CreatedAt,
            UpdatedAt = c.UpdatedAt
        });
    }

    public async Task<CategoryDto> CreateCategoryAsync(CreateCategoryRequest request)
    {
        var category = new Category
        {
            Name = request.Name,
            BusinessId = request.BusinessId,
            CreatedBy = request.CreatedBy
        };
        
        var created = await _categoryRepository.CreateAsync(category);
        
        return new CategoryDto
        {
            Id = created.Id,
            Name = created.Name,
            BusinessId = created.BusinessId,
            CreatedBy = created.CreatedBy,
            CreatedAt = created.CreatedAt
        };
    }

    public async Task<bool> UpdateCategoryAsync(ulong id, UpdateCategoryRequest request)
    {
        var category = await _categoryRepository.GetByIdAsync(id);
        if (category == null) return false;
        
        if (!string.IsNullOrEmpty(request.Name))
            category.Name = request.Name;
        
        await _categoryRepository.UpdateAsync(category);
        return true;
    }

    public async Task<bool> DeleteCategoryAsync(ulong id)
    {
        return await _categoryRepository.DeleteAsync(id);
    }
}

public interface ICategoryService
{
    Task<IEnumerable<CategoryDto>> GetAllCategoriesAsync();
    Task<CategoryDto?> GetCategoryByIdAsync(ulong id);
    Task<IEnumerable<CategoryDto>> GetCategoriesByBusinessIdAsync(ulong businessId);
    Task<CategoryDto> CreateCategoryAsync(CreateCategoryRequest request);
    Task<bool> UpdateCategoryAsync(ulong id, UpdateCategoryRequest request);
    Task<bool> DeleteCategoryAsync(ulong id);
}