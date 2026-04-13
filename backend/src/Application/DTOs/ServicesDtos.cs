namespace Application.DTOs;

public class ServiceDto
{
    public ulong Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Image { get; set; }
    public ulong CategoryId { get; set; }
    public string? CategoryName { get; set; }
    public string? Price { get; set; }
    public string? IsFree { get; set; }
    public string Duration { get; set; } = string.Empty;
    public string? Description { get; set; }
    public ulong BusinessId { get; set; }
    public ulong CreatedBy { get; set; }
    public DateTime? CreatedAt { get; set; }
    public DateTime? UpdatedAt { get; set; }
}

public class CategoryDto
{
    public ulong Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public ulong BusinessId { get; set; }
    public ulong CreatedBy { get; set; }
    public DateTime? CreatedAt { get; set; }
    public DateTime? UpdatedAt { get; set; }
    public List<ServiceDto>? Services { get; set; }
}

public class CreateServiceRequest
{
    public string Name { get; set; } = string.Empty;
    public string? Image { get; set; }
    public ulong CategoryId { get; set; }
    public string? Price { get; set; }
    public string? IsFree { get; set; }
    public string Duration { get; set; } = string.Empty;
    public string? Description { get; set; }
    public ulong BusinessId { get; set; }
    public ulong CreatedBy { get; set; }
}

public class UpdateServiceRequest
{
    public string? Name { get; set; }
    public string? Image { get; set; }
    public ulong? CategoryId { get; set; }
    public string? Price { get; set; }
    public string? IsFree { get; set; }
    public string? Duration { get; set; }
    public string? Description { get; set; }
}

public class CreateCategoryRequest
{
    public string Name { get; set; } = string.Empty;
    public ulong BusinessId { get; set; }
    public ulong CreatedBy { get; set; }
}

public class UpdateCategoryRequest
{
    public string? Name { get; set; }
}