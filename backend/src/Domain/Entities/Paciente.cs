using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Domain.Entities;

[Table("pacientes")]
public class Paciente
{
    [Key]
    [Column("id_paciente")]
    public int Id { get; set; }

    [Required]
    [MaxLength(20)]
    [Column("codigo_expediente")]
    public string CodigoExpediente { get; set; } = string.Empty;

    [Required]
    [MaxLength(100)]
    [Column("nombre")]
    public string Nombre { get; set; } = string.Empty;

    [Required]
    [MaxLength(100)]
    [Column("apellido")]
    public string Apellido { get; set; } = string.Empty;

    [Required]
    [Column("documento_tipo")]
    public string DocumentoTipo { get; set; } = string.Empty;

    [Required]
    [MaxLength(25)]
    [Column("documento_numero")]
    public string DocumentoNumero { get; set; } = string.Empty;

    [Required]
    [Column("fecha_nacimiento")]
    public DateTime FechaNacimiento { get; set; }

    [Required]
    [Column("genero")]
    public string Genero { get; set; } = string.Empty;

    [MaxLength(100)]
    [Column("ocupacion")]
    public string? Ocupacion { get; set; }

    [Required]
    [MaxLength(20)]
    [Column("telefono_movil")]
    public string TelefonoMovil { get; set; } = string.Empty;

    [MaxLength(150)]
    [Column("email")]
    public string? Email { get; set; }

    [Column("direccion")]
    public string? Direccion { get; set; }

    [MaxLength(100)]
    [Column("contacto_emergencia")]
    public string? ContactoEmergencia { get; set; }

    [MaxLength(20)]
    [Column("telefono_emergencia")]
    public string? TelefonoEmergencia { get; set; }

    [MaxLength(5)]
    [Column("grupo_sanguineo")]
    public string? GrupoSanguineo { get; set; }

    [Column("fecha_registro")]
    public DateTime FechaRegistro { get; set; } = DateTime.Now;

    [Column("updated_at")]
    public DateTime UpdatedAt { get; set; } = DateTime.Now;

    public AntecedenteMedico? AntecedenteMedico { get; set; }
    public ICollection<EntradaHistoriaClinica>? EntradasHistoriaClinica { get; set; }
    public ICollection<RegistroFotografico>? RegistrosFotograficos { get; set; }
}
