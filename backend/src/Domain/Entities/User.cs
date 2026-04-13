using System.ComponentModel.DataAnnotations;

namespace Domain.Entities;

public class User
{
    public ulong Id { get; set; }

    [Required]
    [MaxLength(255)]
    public string Name { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    [MaxLength(255)]
    public string Email { get; set; } = string.Empty;

    [MaxLength(255)]
    public string? MobileNo { get; set; }

    public DateTime? EmailVerifiedAt { get; set; }

    [MaxLength(255)]
    public string? Password { get; set; }

    [MaxLength(100)]
    public string? RememberToken { get; set; }

    [Required]
    [MaxLength(255)]
    public string Type { get; set; } = "company";

    public byte ActiveStatus { get; set; } = 0;

    public int ActiveBusiness { get; set; } = 0;

    [MaxLength(255)]
    public string Avatar { get; set; } = "uploads/users-avatar/avatar.png";

    public int RequestedPlan { get; set; } = 0;

    [MaxLength(255)]
    public string? RequestedDuration { get; set; }

    public byte DarkMode { get; set; } = 0;

    [MaxLength(191)]
    public string Lang { get; set; } = "en";

    [MaxLength(255)]
    public string MessengerColor { get; set; } = "#2180f3";

    public int ActivePlan { get; set; } = 0;

    public string? ActiveModule { get; set; }

    public DateTime? PlanExpireDate { get; set; }

    [MaxLength(255)]
    public string? BillingType { get; set; }

    public int TotalUser { get; set; } = -1;

    public int SeederRun { get; set; } = 0;

    public int IsEnableLogin { get; set; } = 1;

    public int IsDisable { get; set; } = 1;

    [MaxLength(255)]
    public string? TrialExpireDate { get; set; }

    [MaxLength(255)]
    public string IsTrialDone { get; set; } = "0";

    [MaxLength(255)]
    public string TotalBusiness { get; set; } = "-1";

    public int BusinessId { get; set; } = 0;

    public int CreatedBy { get; set; } = 0;

    public DateTime? CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }
}

public enum UserRole
{
    Admin,
    Empleado,
    Cliente
}