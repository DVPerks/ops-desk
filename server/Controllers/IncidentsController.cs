using Microsoft.AspNetCore.Mvc;
using OpsDesk.Api.Models;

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
}