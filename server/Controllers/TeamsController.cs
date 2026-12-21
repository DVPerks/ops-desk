using Microsoft.AspNetCore.Mvc;
using OpsDesk.Api.DTOs;
using OpsDesk.Api.Services;

namespace OpsDesk.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TeamsController : ControllerBase
{
    private readonly IDirectoryService _directoryService;

    public TeamsController(IDirectoryService directoryService)
    {
        _directoryService = directoryService;
    }

    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<TeamResponse>>> Get(
        CancellationToken cancellationToken)
    {
        var teams = await _directoryService
            .GetTeamsAsync(cancellationToken);

        return Ok(teams);
    }

    [HttpGet("{id}/members")]
    public async Task<ActionResult<IReadOnlyList<UserResponse>>> GetMembers(
        string id,
        CancellationToken cancellationToken)
    {
        var members = await _directoryService
            .GetTeamMembersAsync(id, cancellationToken);

        if (members is null)
        {
            return NotFound();
        }

        return Ok(members);
    }
}