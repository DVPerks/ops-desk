using OpsDesk.Api.DTOs;

namespace OpsDesk.Api.Services;

public interface IDirectoryService
{
    Task<IReadOnlyList<UserResponse>> GetUsersAsync(
        CancellationToken cancellationToken
    );

    Task<IReadOnlyList<TeamResponse>> GetTeamsAsync(
        CancellationToken cancellationToken
    );

    Task<IReadOnlyList<UserResponse>?> GetTeamMembersAsync(
        string teamId,
        CancellationToken cancellationToken
    );
}