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
  public async Task<ActionResult<IEnumerable<Incident>>> Get(
      CancellationToken cancellationToken)
  {
    var incidents = await _incidentService
        .GetAllAsync(cancellationToken);

    return Ok(incidents);
  }

  [HttpGet("{id}")]
  public async Task<ActionResult<Incident>> GetById(
      string id,
      CancellationToken cancellationToken)
  {
    var incident = await _incidentService
        .GetByIdAsync(id, cancellationToken);

    if (incident is null)
    {
      return NotFound();
    }

    return Ok(incident);
  }

  [HttpPost]
  public async Task<ActionResult<Incident>> Create(
      CreateIncidentRequest request,
      CancellationToken cancellationToken)
  {
    var incident = await _incidentService
        .CreateAsync(request, cancellationToken);

    if (incident is null)
    {
      return BadRequest(new
      {
        message = "Reporter does not exist."
      });
    }

    return CreatedAtAction(
        nameof(GetById),
        new { id = incident.Id },
        incident
    );
  }

  [HttpPatch("{id}/status")]
  public async Task<ActionResult<Incident>> UpdateStatus(
      string id,
      UpdateIncidentStatusRequest request,
      CancellationToken cancellationToken)
  {
    var incident = await _incidentService
        .UpdateStatusAsync(id, request, cancellationToken);

    if (incident is null)
    {
      return NotFound();
    }

    return Ok(incident);
  }

  [HttpDelete("{id}")]
  public async Task<IActionResult> Delete(
      string id,
      CancellationToken cancellationToken)
  {
    var deleted = await _incidentService
        .DeleteAsync(id, cancellationToken);

    if (!deleted)
    {
      return NotFound();
    }

    return NoContent();
  }
}