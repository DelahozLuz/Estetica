using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Domain.Entities;

[Table("antecedentes_medicos")]
public class AntecedenteMedico
{
    [Key]
    [Column("id_antecedente")]
    public int Id { get; set; }

    [Required]
    [Column("id_paciente")]
    public int IdPaciente { get; set; }

    [Column("alergias")]
    public string? Alergias { get; set; }

    [Column("patologias_cronicas")]
    public string? PatologiasCronicas { get; set; }

    [Column("cirugias_previas")]
    public string? CirugiasPrevias { get; set; }

    [Column("medicamentos_actuales")]
    public string? MedicamentosActuales { get; set; }

    [MaxLength(255)]
    [Column("habitos_toxicos")]
    public string? HabitosToxicos { get; set; }

    [Column("antecedentes_familiares")]
    public string? AntecedentesFamiliares { get; set; }

    [MaxLength(255)]
    [Column("observaciones_piel")]
    public string? ObservacionesPiel { get; set; }

    [ForeignKey("IdPaciente")]
    public Paciente? Paciente { get; set; }
}
