using Domain.Entities;
using Domain.Interfaces;
using Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Repositories;

public class ServiceRepository : IServiceRepository
{
    private readonly ApplicationDbContext _context;

    public ServiceRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<Service>> GetAllAsync()
    {
        return await _context.Services
            .Include(s => s.Category)
            .ToListAsync();
    }

    public async Task<Service?> GetByIdAsync(ulong id)
    {
        return await _context.Services
            .Include(s => s.Category)
            .FirstOrDefaultAsync(s => s.Id == id);
    }

    public async Task<IEnumerable<Service>> GetByBusinessIdAsync(ulong businessId)
    {
        return await _context.Services
            .Include(s => s.Category)
            .Where(s => s.BusinessId == businessId)
            .ToListAsync();
    }

    public async Task<IEnumerable<Service>> GetByCategoryIdAsync(ulong categoryId)
    {
        return await _context.Services
            .Where(s => s.CategoryId == categoryId)
            .ToListAsync();
    }

    public async Task<Service> CreateAsync(Service service)
    {
        _context.Services.Add(service);
        await _context.SaveChangesAsync();
        return service;
    }

    public async Task<Service> UpdateAsync(Service service)
    {
        service.UpdatedAt = DateTime.UtcNow;
        _context.Services.Update(service);
        await _context.SaveChangesAsync();
        return service;
    }

    public async Task<bool> DeleteAsync(ulong id)
    {
        var service = await _context.Services.FindAsync(id);
        if (service == null) return false;
        
        _context.Services.Remove(service);
        await _context.SaveChangesAsync();
        return true;
    }
}

public class CategoryRepository : ICategoryRepository
{
    private readonly ApplicationDbContext _context;

    public CategoryRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<Category>> GetAllAsync()
    {
        return await _context.Categories
            .Include(c => c.Services)
            .ToListAsync();
    }

    public async Task<Category?> GetByIdAsync(ulong id)
    {
        return await _context.Categories
            .Include(c => c.Services)
            .FirstOrDefaultAsync(c => c.Id == id);
    }

    public async Task<IEnumerable<Category>> GetByBusinessIdAsync(ulong businessId)
    {
        return await _context.Categories
            .Where(c => c.BusinessId == businessId)
            .ToListAsync();
    }

    public async Task<Category> CreateAsync(Category category)
    {
        _context.Categories.Add(category);
        await _context.SaveChangesAsync();
        return category;
    }

    public async Task<Category> UpdateAsync(Category category)
    {
        category.UpdatedAt = DateTime.UtcNow;
        _context.Categories.Update(category);
        await _context.SaveChangesAsync();
        return category;
    }

    public async Task<bool> DeleteAsync(ulong id)
    {
        var category = await _context.Categories.FindAsync(id);
        if (category == null) return false;
        
        _context.Categories.Remove(category);
        await _context.SaveChangesAsync();
        return true;
    }
}