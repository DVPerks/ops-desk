using Microsoft.EntityFrameworkCore;
using OpsDesk.Api.Models;

namespace OpsDesk.Api.Data;

public class OpsDeskDbContext : DbContext
{
  public OpsDeskDbContext(
      DbContextOptions<OpsDeskDbContext> options)
      : base(options)
  {
  }

  public DbSet<Incident> Incidents => Set<Incident>();

  public DbSet<User> Users => Set<User>();

  public DbSet<Team> Teams => Set<Team>();

  public DbSet<TeamMembership> TeamMemberships =>
    Set<TeamMembership>();

  protected override void OnModelCreating(ModelBuilder modelBuilder)
  {
    modelBuilder.Entity<Incident>(entity =>
{
  entity.HasKey(incident => incident.Id);

  entity.Property(incident => incident.Id)
        .ValueGeneratedNever();

  entity.HasOne<User>()
        .WithMany()
        .HasForeignKey(incident => incident.ReporterId)
        .IsRequired()
        .OnDelete(DeleteBehavior.Restrict);

  entity.HasOne<User>()
        .WithMany()
        .HasForeignKey(incident => incident.AssigneeId)
        .IsRequired(false)
        .OnDelete(DeleteBehavior.SetNull);

  entity.HasOne<Team>()
        .WithMany()
        .HasForeignKey(incident => incident.TeamId)
        .IsRequired(false)
        .OnDelete(DeleteBehavior.SetNull);

  modelBuilder.Entity<TeamMembership>(entity =>
  {
    entity.HasKey(membership => new
    {
      membership.UserId,
      membership.TeamId
    });

    entity.HasOne<User>()
        .WithMany()
        .HasForeignKey(membership => membership.UserId)
        .OnDelete(DeleteBehavior.Cascade);

    entity.HasOne<Team>()
        .WithMany()
        .HasForeignKey(membership => membership.TeamId)
        .OnDelete(DeleteBehavior.Cascade);
  });
});
  }
}