using Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) 
        : base(options) { }

    public DbSet<User> Users { get; set; }
    public DbSet<Service> Services { get; set; }
    public DbSet<Category> Categories { get; set; }
    public DbSet<Paciente> Pacientes { get; set; }
    public DbSet<AntecedenteMedico> AntecedentesMedicos { get; set; }
    public DbSet<EntradaHistoriaClinica> EntradasHistoriaClinica { get; set; }
    public DbSet<RegistroFotografico> RegistrosFotograficos { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        
        modelBuilder.Entity<User>(entity =>
        {
            entity.ToTable("users");
            entity.HasKey(e => e.Id);
            
            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.Name).HasColumnName("name").HasMaxLength(255).IsRequired();
            entity.Property(e => e.Email).HasColumnName("email").HasMaxLength(255).IsRequired();
            entity.Property(e => e.MobileNo).HasColumnName("mobile_no").HasMaxLength(255);
            entity.Property(e => e.EmailVerifiedAt).HasColumnName("email_verified_at");
            entity.Property(e => e.Password).HasColumnName("password").HasMaxLength(255);
            entity.Property(e => e.RememberToken).HasColumnName("remember_token").HasMaxLength(100);
            entity.Property(e => e.Type).HasColumnName("type").HasMaxLength(255).HasDefaultValue("company");
            entity.Property(e => e.ActiveStatus).HasColumnName("active_status").HasDefaultValue((byte)0);
            entity.Property(e => e.ActiveBusiness).HasColumnName("active_business").HasDefaultValue(0);
            entity.Property(e => e.Avatar).HasColumnName("avatar").HasMaxLength(255).HasDefaultValue("uploads/users-avatar/avatar.png");
            entity.Property(e => e.RequestedPlan).HasColumnName("requested_plan").HasDefaultValue(0);
            entity.Property(e => e.RequestedDuration).HasColumnName("requested_duration").HasMaxLength(255);
            entity.Property(e => e.DarkMode).HasColumnName("dark_mode").HasDefaultValue((byte)0);
            entity.Property(e => e.Lang).HasColumnName("lang").HasMaxLength(191).HasDefaultValue("en");
            entity.Property(e => e.MessengerColor).HasColumnName("messenger_color").HasMaxLength(255).HasDefaultValue("#2180f3");
            entity.Property(e => e.ActivePlan).HasColumnName("active_plan").HasDefaultValue(0);
            entity.Property(e => e.ActiveModule).HasColumnName("active_module");
            entity.Property(e => e.PlanExpireDate).HasColumnName("plan_expire_date");
            entity.Property(e => e.BillingType).HasColumnName("billing_type").HasMaxLength(255);
            entity.Property(e => e.TotalUser).HasColumnName("total_user").HasDefaultValue(-1);
            entity.Property(e => e.SeederRun).HasColumnName("seeder_run").HasDefaultValue(0);
            entity.Property(e => e.IsEnableLogin).HasColumnName("is_enable_login").HasDefaultValue(1);
            entity.Property(e => e.IsDisable).HasColumnName("is_disable").HasDefaultValue(1);
            entity.Property(e => e.TrialExpireDate).HasColumnName("trial_expire_date").HasMaxLength(255);
            entity.Property(e => e.IsTrialDone).HasColumnName("is_trial_done").HasMaxLength(255).HasDefaultValue("0");
            entity.Property(e => e.TotalBusiness).HasColumnName("total_business").HasMaxLength(255).HasDefaultValue("-1");
            entity.Property(e => e.BusinessId).HasColumnName("business_id").HasDefaultValue(0);
            entity.Property(e => e.CreatedBy).HasColumnName("created_by").HasDefaultValue(0);
            entity.Property(e => e.CreatedAt).HasColumnName("created_at");
            entity.Property(e => e.UpdatedAt).HasColumnName("updated_at");
            
            entity.HasIndex(e => e.Email).IsUnique();
        });

        modelBuilder.Entity<Service>(entity =>
        {
            entity.ToTable("services");
            entity.HasKey(e => e.Id);
            
            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.Name).HasColumnName("name").HasMaxLength(255).IsRequired();
            entity.Property(e => e.Image).HasColumnName("image");
            entity.Property(e => e.CategoryId).HasColumnName("category_id");
            entity.Property(e => e.Price).HasColumnName("price").HasMaxLength(255);
            entity.Property(e => e.IsFree).HasColumnName("is_free").HasMaxLength(255);
            entity.Property(e => e.Duration).HasColumnName("duration").HasMaxLength(255).IsRequired();
            entity.Property(e => e.Description).HasColumnName("description");
            entity.Property(e => e.BusinessId).HasColumnName("business_id");
            entity.Property(e => e.CreatedBy).HasColumnName("created_by");
            entity.Property(e => e.CreatedAt).HasColumnName("created_at");
            entity.Property(e => e.UpdatedAt).HasColumnName("updated_at");

            entity.HasOne(e => e.Category)
                .WithMany(c => c.Services)
                .HasForeignKey(e => e.CategoryId);
        });

        modelBuilder.Entity<Category>(entity =>
        {
            entity.ToTable("categories");
            entity.HasKey(e => e.Id);
            
            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.Name).HasColumnName("name").HasMaxLength(255).IsRequired();
            entity.Property(e => e.BusinessId).HasColumnName("business_id");
            entity.Property(e => e.CreatedBy).HasColumnName("created_by");
            entity.Property(e => e.CreatedAt).HasColumnName("created_at");
            entity.Property(e => e.UpdatedAt).HasColumnName("updated_at");
        });

        modelBuilder.Entity<Paciente>(entity =>
        {
            entity.ToTable("hc_pacientes");
            entity.HasKey(e => e.Id);
            
            entity.Property(e => e.Id).HasColumnName("id_paciente");
            entity.Property(e => e.CodigoExpediente).HasColumnName("codigo_expediente").HasMaxLength(20);
            entity.Property(e => e.Nombre).HasColumnName("nombre").HasMaxLength(100);
            entity.Property(e => e.Apellido).HasColumnName("apellido").HasMaxLength(100);
            entity.Property(e => e.DocumentoTipo).HasColumnName("documento_tipo");
            entity.Property(e => e.DocumentoNumero).HasColumnName("documento_numero").HasMaxLength(25);
            entity.Property(e => e.FechaNacimiento).HasColumnName("fecha_nacimiento");
            entity.Property(e => e.Genero).HasColumnName("genero");
            entity.Property(e => e.Ocupacion).HasColumnName("ocupacion").HasMaxLength(100);
            entity.Property(e => e.TelefonoMovil).HasColumnName("telefono_movil").HasMaxLength(20);
            entity.Property(e => e.Email).HasColumnName("email").HasMaxLength(150);
            entity.Property(e => e.Direccion).HasColumnName("direccion");
            entity.Property(e => e.ContactoEmergencia).HasColumnName("contacto_emergencia").HasMaxLength(100);
            entity.Property(e => e.TelefonoEmergencia).HasColumnName("telefono_emergencia").HasMaxLength(20);
            entity.Property(e => e.GrupoSanguineo).HasColumnName("grupo_sanguineo").HasMaxLength(5);
            entity.Property(e => e.FechaRegistro).HasColumnName("fecha_registro");
            entity.Property(e => e.UpdatedAt).HasColumnName("updated_at");
            
            entity.HasIndex(e => e.DocumentoNumero).IsUnique();
            entity.HasIndex(e => e.CodigoExpediente).IsUnique();
        });

        modelBuilder.Entity<AntecedenteMedico>(entity =>
        {
            entity.ToTable("hc_antecedentes_medicos");
            entity.HasKey(e => e.Id);
            
            entity.Property(e => e.Id).HasColumnName("id_antecedente");
            entity.Property(e => e.IdPaciente).HasColumnName("id_paciente");
            entity.Property(e => e.Alergias).HasColumnName("alergias");
            entity.Property(e => e.PatologiasCronicas).HasColumnName("patologias_cronicas");
            entity.Property(e => e.CirugiasPrevias).HasColumnName("cirugias_previas");
            entity.Property(e => e.MedicamentosActuales).HasColumnName("medicamentos_actuales");
            entity.Property(e => e.HabitosToxicos).HasColumnName("habitos_toxicos").HasMaxLength(255);
            entity.Property(e => e.AntecedentesFamiliares).HasColumnName("antecedentes_familiares");
            entity.Property(e => e.ObservacionesPiel).HasColumnName("observaciones_piel").HasMaxLength(255);
            
            entity.HasOne(e => e.Paciente)
                .WithOne(p => p.AntecedenteMedico)
                .HasForeignKey<AntecedenteMedico>(e => e.IdPaciente);
        });

        modelBuilder.Entity<EntradaHistoriaClinica>(entity =>
        {
            entity.ToTable("hc_entradas_historia_clinica");
            entity.HasKey(e => e.Id);
            
            entity.Property(e => e.Id).HasColumnName("id_entrada");
            entity.Property(e => e.IdPaciente).HasColumnName("id_paciente");
            entity.Property(e => e.IdProfesional).HasColumnName("id_profesional");
            entity.Property(e => e.FechaHora).HasColumnName("fecha_hora");
            entity.Property(e => e.MotivoConsulta).HasColumnName("motivo_consulta").HasMaxLength(255);
            entity.Property(e => e.SignosVitales).HasColumnName("signos_vitales");
            entity.Property(e => e.ExploracionFisica).HasColumnName("exploracion_fisica");
            entity.Property(e => e.PlanTratamiento).HasColumnName("plan_tratamiento");
            entity.Property(e => e.ObservacionesInternas).HasColumnName("observaciones_internas");
            
            entity.HasOne(e => e.Paciente)
                .WithMany(p => p.EntradasHistoriaClinica)
                .HasForeignKey(e => e.IdPaciente);
            
            entity.HasOne(e => e.Profesional)
                .WithMany()
                .HasForeignKey(e => e.IdProfesional);
        });

        modelBuilder.Entity<RegistroFotografico>(entity =>
        {
            entity.ToTable("hc_registro_fotografico");
            entity.HasKey(e => e.Id);
            
            entity.Property(e => e.Id).HasColumnName("id_foto");
            entity.Property(e => e.IdPaciente).HasColumnName("id_paciente");
            entity.Property(e => e.IdEntrada).HasColumnName("id_entrada");
            entity.Property(e => e.UrlFoto).HasColumnName("url_foto").HasMaxLength(255);
            entity.Property(e => e.Etiqueta).HasColumnName("etiqueta").HasMaxLength(20);
            entity.Property(e => e.ZonaCuerpo).HasColumnName("zona_cuerpo").HasMaxLength(100);
            entity.Property(e => e.FechaSubida).HasColumnName("fecha_subida");
            
            entity.HasOne(e => e.Paciente)
                .WithMany(p => p.RegistrosFotograficos)
                .HasForeignKey(e => e.IdPaciente);
            
            entity.HasOne(e => e.Entrada)
                .WithMany(e => e.RegistrosFotograficos)
                .HasForeignKey(e => e.IdEntrada)
                .OnDelete(DeleteBehavior.SetNull);
        });
    }
}