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

  protected override void OnModelCreating(ModelBuilder modelBuilder)
  {
    modelBuilder.Entity<Incident>(entity =>
    {
      entity.HasKey(incident => incident.Id);

      entity.Property(incident => incident.Id).ValueGeneratedNever();
    });
  }
}