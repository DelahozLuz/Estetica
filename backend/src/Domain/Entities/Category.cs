using System.ComponentModel.DataAnnotations;

namespace Domain.Entities;

public class Category
{
    public ulong Id { get; set; }

    [Required]
    [MaxLength(255)]
    public string Name { get; set; } = string.Empty;

    public ulong BusinessId { get; set; }

    public ulong CreatedBy { get; set; }

    public DateTime? CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }

    public ICollection<Service>? Services { get; set; }
}