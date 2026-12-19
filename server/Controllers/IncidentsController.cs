using Microsoft.AspNetCore.Mvc;
using OpsDesk.Api.Models;
using OpsDesk.Api.DTOs;

namespace OpsDesk.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class IncidentsController : ControllerBase
{
  private static readonly List<Incident> Incidents = new()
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

  private static int _lastIncidentNumber = 1003;

  [HttpPost]
  public ActionResult<Incident> Create(CreateIncidentRequest request)
  {
    var now = DateTimeOffset.UtcNow;

    var incident = new Incident
    {
      Id = $"INC-{Interlocked.Increment(ref _lastIncidentNumber)}",
      Title = request.Title,
      Description = request.Description,
      Priority = request.Priority,
      Category = request.Category,
      ReporterId = request.ReporterId,
      Status = "open",
      CreatedAt = now,
      UpdatedAt = now
    };

    Incidents.Add(incident);

    return CreatedAtAction(
      nameof(GetById),
      new { id = incident.Id },
      incident
    );
  }

  [HttpGet]
  public ActionResult<IEnumerable<Incident>> Get()
  {
    return Ok(Incidents);
  }

  [HttpGet("{id}")]
  public ActionResult<Incident> GetById(string id)
  {
    // Find the incident
    var incident = Incidents.FirstOrDefault(
        incident => incident.Id == id
    );

    // Return NotFound() if it doesn't exist
    if (incident == null)
    {
      return NotFound();
    }

    // Return Ok() with the incident if it exists
    return Ok(incident);
  }

  [HttpPatch("{id}/status")]
  public ActionResult<Incident> UpdateStatus(
    string id,
    UpdateIncidentStatusRequest request)
  {
    // Find the incident
    var incident = Incidents.FirstOrDefault(
      incident => incident.Id == id
    );

    // Return NotFound() if it doesn't exist
    if (incident == null)
    {
      return NotFound();
    }

    // 3. Return the incident if its status is unchanged.
    if (incident.Status == request.Status)
    {
      return Ok(incident);
    }

    // 4. Generate a UTC timestamp.
    var now = DateTimeOffset.UtcNow;

    // 5. Update the status and UpdatedAt.
    incident.Status = request.Status;
    incident.UpdatedAt = now;

    // 6. Handle ResolvedAt.
    incident.ResolvedAt = request.Status is "resolved" or "closed"
      ? incident.ResolvedAt ?? now
      : null;

    // 7. Return the updated incident.
    return Ok(incident);
  }

  [HttpDelete("{id}")]
  public IActionResult Delete(string id)
  {
    var incident = Incidents.FirstOrDefault(
      incident => incident.Id == id
    );

    if (incident == null)
    {
      return NotFound();
    }

    Incidents.Remove(incident);

    return NoContent();
  }
}