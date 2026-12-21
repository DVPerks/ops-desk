using Microsoft.EntityFrameworkCore;
using OpsDesk.Api.Data;
using OpsDesk.Api.DTOs;

namespace OpsDesk.Api.Services;

public class DirectoryService : IDirectoryService
{
    private readonly OpsDeskDbContext _context;

    public DirectoryService(OpsDeskDbContext context)
    {
        _context = context;
    }

    public async Task<IReadOnlyList<UserResponse>> GetUsersAsync(
        CancellationToken cancellationToken)
    {
        return await _context.Users
            .OrderBy(user => user.DisplayName)
            .Select(user => new UserResponse(
                user.Id,
                user.DisplayName,
                user.Email
            ))
            .ToListAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<TeamResponse>> GetTeamsAsync(
        CancellationToken cancellationToken)
    {
        return await _context.Teams
            .OrderBy(team => team.Name)
            .Select(team => new TeamResponse(
                team.Id,
                team.Name,
                team.Description,
                _context.TeamMemberships.Count(
                    membership => membership.TeamId == team.Id
                )
            ))
            .ToListAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<UserResponse>?> GetTeamMembersAsync(
        string teamId,
        CancellationToken cancellationToken)
    {
        var teamExists = await _context.Teams.AnyAsync(
            team => team.Id == teamId,
            cancellationToken
        );

        if (!teamExists)
        {
            return null;
        }

        var query =
            from membership in _context.TeamMemberships
            join user in _context.Users
                on membership.UserId equals user.Id
            where membership.TeamId == teamId
            orderby user.DisplayName
            select new UserResponse(
                user.Id,
                user.DisplayName,
                user.Email
            );

        return await query.ToListAsync(cancellationToken);
    }
}