using Microsoft.EntityFrameworkCore;
using OpsDesk.Api.Models;

namespace OpsDesk.Api.Data;

public static class DemoReferenceSeeder
{
    public static async Task SeedAsync(OpsDeskDbContext context)
    {
        var users = new[]
        {
            new User
            {
                Id = "USR-001",
                DisplayName = "Alex Morgan",
                Email = "alex.morgan@example.com"
            },
            new User
            {
                Id = "USR-002",
                DisplayName = "Jordan Lee",
                Email = "jordan.lee@example.com"
            },
            new User
            {
                Id = "USR-003",
                DisplayName = "Taylor Brooks",
                Email = "taylor.brooks@example.com"
            }
        };

        var teams = new[]
        {
            new Team
            {
                Id = "TEAM-001",
                Name = "IT Operations",
                Description = "Infrastructure and technical support."
            },
            new Team
            {
                Id = "TEAM-002",
                Name = "Security",
                Description = "Security monitoring and incident response."
            }
        };

        var existingUserIds = (
            await context.Users
                .Select(user => user.Id)
                .ToListAsync()
        ).ToHashSet();

        var existingTeamIds = (
            await context.Teams
                .Select(team => team.Id)
                .ToListAsync()
        ).ToHashSet();

        context.Users.AddRange(
            users.Where(user => !existingUserIds.Contains(user.Id))
        );

        context.Teams.AddRange(
            teams.Where(team => !existingTeamIds.Contains(team.Id))
        );

        await context.SaveChangesAsync();

        var memberships = new[]
        {
            new TeamMembership
            {
                UserId = "USR-001",
                TeamId = "TEAM-001"
            },
            new TeamMembership
            {
                UserId = "USR-002",
                TeamId = "TEAM-001"
            },
            new TeamMembership
            {
                UserId = "USR-002",
                TeamId = "TEAM-002"
            },
            new TeamMembership
            {
                UserId = "USR-003",
                TeamId = "TEAM-002"
            }
        };

        var existingMemberships = await context.TeamMemberships
            .Select(membership => new
            {
                membership.UserId,
                membership.TeamId
            })
            .ToListAsync();

        var existingMembershipKeys = existingMemberships
            .Select(membership => (
                membership.UserId,
                membership.TeamId
            ))
            .ToHashSet();

        var missingMemberships = memberships.Where(
            membership => !existingMembershipKeys.Contains((
                membership.UserId,
                membership.TeamId
            ))
        );

        context.TeamMemberships.AddRange(missingMemberships);

        await context.SaveChangesAsync();
    }
}