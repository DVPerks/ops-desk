using Microsoft.AspNetCore.Mvc;
using OpsDesk.Api.DTOs;
using OpsDesk.Api.Services;

namespace OpsDesk.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UsersController : ControllerBase
{
    private readonly IDirectoryService _directoryService;

    public UsersController(IDirectoryService directoryService)
    {
        _directoryService = directoryService;
    }

    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<UserResponse>>> Get(
        CancellationToken cancellationToken)
    {
        var users = await _directoryService
            .GetUsersAsync(cancellationToken);

        return Ok(users);
    }
}