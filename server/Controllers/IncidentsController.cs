using Microsoft.AspNetCore.Mvc;
using OpsDesk.Api.Models;
using OpsDesk.Api.DTOs;
using OpsDesk.Api.Services;

namespace OpsDesk.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class IncidentsController : ControllerBase
{
  private readonly IIncidentService _incidentService;

  public IncidentsController(IIncidentService incidentService)
  {
    _incidentService = incidentService;
  }

  [HttpGet]
  public ActionResult<IEnumerable<Incident>> Get()
  {
    return Ok(_incidentService.GetAll());
  }

  [HttpGet("{id}")]
  public ActionResult<Incident> GetById(string id)
  {
    var incident = _incidentService.GetById(id);

    if (incident is null)
    {
      return NotFound();
    }

    return Ok(incident);
  }

  [HttpPost]
  public ActionResult<Incident> Create(CreateIncidentRequest request)
  {
    var incident = _incidentService.Create(request);

    return CreatedAtAction(
      nameof(GetById),
      new { id = incident.Id },
      incident
    );
  }

  [HttpPatch("{id}/status")]
  public ActionResult<Incident> UpdateStatus(
    string id,
    UpdateIncidentStatusRequest request)
  {
    var incident = _incidentService.UpdateStatus(id, request);

    if (incident is null)
    {
      return NotFound();
    }

    return Ok(incident);
  }

  [HttpDelete("{id}")]
  public IActionResult Delete(string id)
  {
    var deleted = _incidentService.Delete(id);

    if (!deleted)
    {
      return NotFound();
    }

    return NoContent();
  }
}