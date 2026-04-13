using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Domain.Entities;

[Table("entradas_historia_clinica")]
public class EntradaHistoriaClinica
{
    [Key]
    [Column("id_entrada")]
    public int Id { get; set; }

    [Required]
    [Column("id_paciente")]
    public int IdPaciente { get; set; }

    [Required]
    [Column("id_profesional")]
    public ulong IdProfesional { get; set; }

    [Column("fecha_hora")]
    public DateTime FechaHora { get; set; } = DateTime.Now;

    [Required]
    [MaxLength(255)]
    [Column("motivo_consulta")]
    public string MotivoConsulta { get; set; } = string.Empty;

    [Column("signos_vitales")]
    public string? SignosVitales { get; set; }

    [Column("exploracion_fisica")]
    public string? ExploracionFisica { get; set; }

    [Column("plan_tratamiento")]
    public string? PlanTratamiento { get; set; }

    [Column("observaciones_internas")]
    public string? ObservacionesInternas { get; set; }

    [ForeignKey("IdPaciente")]
    public Paciente? Paciente { get; set; }

    [ForeignKey("IdProfesional")]
    public User? Profesional { get; set; }

    public ICollection<RegistroFotografico>? RegistrosFotograficos { get; set; }
}
