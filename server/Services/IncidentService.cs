using Microsoft.EntityFrameworkCore;
using OpsDesk.Api.Data;
using OpsDesk.Api.DTOs;
using OpsDesk.Api.Models;

namespace OpsDesk.Api.Services;

public class IncidentService : IIncidentService
{
  private readonly OpsDeskDbContext _context;

  public IncidentService(OpsDeskDbContext context)
  {
    _context = context;
  }

  public async Task<IEnumerable<Incident>> GetAllAsync(
      CancellationToken cancellationToken)
  {
    return await _context.Incidents
        .AsNoTracking()
        .ToListAsync(cancellationToken);
  }

  public async Task<Incident?> GetByIdAsync(
      string id,
      CancellationToken cancellationToken)
  {
    return await _context.Incidents
        .AsNoTracking()
        .FirstOrDefaultAsync(
            incident => incident.Id == id,
            cancellationToken
        );
  }

  public async Task<Incident?> CreateAsync(
    CreateIncidentRequest request,
    CancellationToken cancellationToken)
  {
    var reporterExists = await _context.Users
        .AnyAsync(
            user => user.Id == request.ReporterId,
            cancellationToken
        );

    if (!reporterExists)
    {
      return null;
    }

    var now = DateTimeOffset.UtcNow;

    var incident = new Incident
    {
      Id = $"INC-{Guid.NewGuid():N}",
      Title = request.Title,
      Description = request.Description,
      Priority = request.Priority,
      Category = request.Category,
      ReporterId = request.ReporterId,
      Status = "open",
      CreatedAt = now,
      UpdatedAt = now,
      ResolvedAt = null
    };

    _context.Incidents.Add(incident);

    await _context.SaveChangesAsync(cancellationToken);

    return incident;
  }

  public async Task<Incident?> UpdateStatusAsync(
      string id,
      UpdateIncidentStatusRequest request,
      CancellationToken cancellationToken)
  {
    var incident = await _context.Incidents
        .FirstOrDefaultAsync(
            incident => incident.Id == id,
            cancellationToken
        );

    if (incident is null)
    {
      return null;
    }

    if (incident.Status == request.Status)
    {
      return incident;
    }

    var now = DateTimeOffset.UtcNow;

    incident.Status = request.Status;
    incident.UpdatedAt = now;

    incident.ResolvedAt =
        request.Status is "resolved" or "closed"
            ? incident.ResolvedAt ?? now
            : null;

    await _context.SaveChangesAsync(cancellationToken);

    return incident;
  }

  public async Task<bool> DeleteAsync(
      string id,
      CancellationToken cancellationToken)
  {
    var incident = await _context.Incidents
        .FirstOrDefaultAsync(
            incident => incident.Id == id,
            cancellationToken
        );

    if (incident is null)
    {
      return false;
    }

    _context.Incidents.Remove(incident);

    await _context.SaveChangesAsync(cancellationToken);

    return true;
  }
}