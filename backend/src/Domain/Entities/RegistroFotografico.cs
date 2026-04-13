using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Domain.Entities;

[Table("registro_fotografico")]
public class RegistroFotografico
{
    [Key]
    [Column("id_foto")]
    public int Id { get; set; }

    [Required]
    [Column("id_paciente")]
    public int IdPaciente { get; set; }

    [Column("id_entrada")]
    public int? IdEntrada { get; set; }

    [Required]
    [MaxLength(255)]
    [Column("url_foto")]
    public string UrlFoto { get; set; } = string.Empty;

    [MaxLength(20)]
    [Column("etiqueta")]
    public string Etiqueta { get; set; } = "Evolucion";

    [MaxLength(100)]
    [Column("zona_cuerpo")]
    public string? ZonaCuerpo { get; set; }

    [Column("fecha_subida")]
    public DateTime FechaSubida { get; set; } = DateTime.Now;

    [ForeignKey("IdPaciente")]
    public Paciente? Paciente { get; set; }

    [ForeignKey("IdEntrada")]
    public EntradaHistoriaClinica? Entrada { get; set; }
}
