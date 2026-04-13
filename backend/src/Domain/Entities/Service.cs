using System.ComponentModel.DataAnnotations;

namespace Domain.Entities;

public class Service
{
    public ulong Id { get; set; }

    [Required]
    [MaxLength(255)]
    public string Name { get; set; } = string.Empty;

    public string? Image { get; set; }

    public ulong CategoryId { get; set; }

    [MaxLength(255)]
    public string? Price { get; set; }

    [MaxLength(255)]
    public string? IsFree { get; set; }

    [Required]
    [MaxLength(255)]
    public string Duration { get; set; } = string.Empty;

    public string? Description { get; set; }

    public ulong BusinessId { get; set; }

    public ulong CreatedBy { get; set; }

    public DateTime? CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }

    public Category? Category { get; set; }
}