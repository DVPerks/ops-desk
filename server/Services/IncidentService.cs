using OpsDesk.Api.DTOs;
using OpsDesk.Api.Models;

namespace OpsDesk.Api.Services;

public class IncidentService : IIncidentService
{
  private readonly object _syncRoot = new();
  private int _lastIncidentNumber = 1003;

  private readonly List<Incident> _incidents = new()
  {
    new Incident
    {
      Id = "INC-1001",
      Title = "Network connectivity failure",
      Description = "Employees cannot access the internal network.",
      Priority = "high",
      Status = "open",
      Category = "network",
      ReporterId = "USR-001",
      AssigneeId = null,
      TeamId = null,
      CreatedAt = DateTimeOffset.UtcNow,
      UpdatedAt = DateTimeOffset.UtcNow,
      ResolvedAt = null
    },
    new Incident
    {
      Id = "INC-1002",
      Title = "Printer Jammed",
      Description = "Printer stuck with paper jam",
      Priority = "medium",
      Status = "assigned",
      Category = "hardware",
      ReporterId = "USR-001",
      AssigneeId = "USR-002",
      TeamId = "TEAM-002",
      CreatedAt = DateTimeOffset.UtcNow,
      UpdatedAt = DateTimeOffset.UtcNow,
      ResolvedAt = null
    },
    new Incident
    {
      Id = "INC-1003",
      Title = "Just wanted to say hi",
      Description = "Just wanted to say hi. Have a nice day.",
      Priority = "low",
      Status = "resolved",
      Category = "other",
      ReporterId = "USR-003",
      AssigneeId = null,
      TeamId = null,
      CreatedAt = DateTimeOffset.UtcNow,
      UpdatedAt = DateTimeOffset.UtcNow,
      ResolvedAt = DateTimeOffset.UtcNow
    }
  };

  public IEnumerable<Incident> GetAll()
  {
    lock (_syncRoot)
    {
      return _incidents
        .Select(CopyIncident)
        .ToList();
    }
  }

  public Incident? GetById(string id)
  {
    lock (_syncRoot)
    {
      var incident = _incidents.FirstOrDefault(
        incident => incident.Id == id
      );

      return incident is null
        ? null
        : CopyIncident(incident);
    }
  }

  public Incident Create(CreateIncidentRequest request)
  {
    lock (_syncRoot)
    {
      var now = DateTimeOffset.UtcNow;
      var nextNumber = ++_lastIncidentNumber;

      var incident = new Incident
      {
        Id = $"INC-{nextNumber}",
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

      _incidents.Add(incident);

      return CopyIncident(incident);
    }
  }

  public Incident? UpdateStatus(
    string id,
    UpdateIncidentStatusRequest request)
  {
    lock (_syncRoot)
    {
      var incident = _incidents.FirstOrDefault(
        incident => incident.Id == id
      );

      if (incident is null)
      {
        return null;
      }

      if (incident.Status == request.Status)
      {
        return CopyIncident(incident);
      }

      var now = DateTimeOffset.UtcNow;

      incident.Status = request.Status;
      incident.UpdatedAt = now;

      incident.ResolvedAt = request.Status is "resolved" or "closed"
        ? incident.ResolvedAt ?? now
        : null;

      return CopyIncident(incident);
    }
  }

  public bool Delete(string id)
  {
    lock (_syncRoot)
    {
      var incident = _incidents.FirstOrDefault(
        incident => incident.Id == id
      );

      if (incident is null)
      {
        return false;
      }

      return _incidents.Remove(incident);
    }
  }

  private static Incident CopyIncident(Incident incident)
  {
    return new Incident
    {
      Id = incident.Id,
      Title = incident.Title,
      Description = incident.Description,
      Priority = incident.Priority,
      Status = incident.Status,
      Category = incident.Category,
      ReporterId = incident.ReporterId,
      AssigneeId = incident.AssigneeId,
      TeamId = incident.TeamId,
      CreatedAt = incident.CreatedAt,
      UpdatedAt = incident.UpdatedAt,
      ResolvedAt = incident.ResolvedAt
    };
  }
}