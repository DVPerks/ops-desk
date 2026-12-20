using Microsoft.EntityFrameworkCore;
using OpsDesk.Api.Models;

namespace OpsDesk.Api.Data;

public static class DemoIncidentSeeder
{
    public static async Task<int> SeedAsync(OpsDeskDbContext context)
    {
        var now = DateTimeOffset.UtcNow;

        Incident Create(
            int number,
            string title,
            string description,
            string priority,
            string status,
            string category,
            int createdDaysAgo,
            int updatedDaysAgo,
            int? resolvedDaysAgo = null)
        {
            return new Incident
            {
                Id = $"INC-{number}",
                Title = title,
                Description = description,
                Priority = priority,
                Status = status,
                Category = category,
                ReporterId = "USR-001",
                AssigneeId = status == "open" ? null : "USR-002",
                TeamId = status == "open" ? null : "TEAM-001",
                CreatedAt = now.AddDays(-createdDaysAgo),
                UpdatedAt = now.AddDays(-updatedDaysAgo),
                ResolvedAt = resolvedDaysAgo.HasValue
                    ? now.AddDays(-resolvedDaysAgo.Value)
                    : null
            };
        }

        var demoIncidents = new[]
        {
            Create(
                1001,
                "VPN connectivity failure",
                "Employees cannot connect to the corporate VPN.",
                "high", "open", "network",
                0, 0
            ),
            Create(
                1002,
                "Employee account locked",
                "User is unable to access internal applications.",
                "medium", "assigned", "security",
                1, 0
            ),
            Create(
                1003,
                "Production API outage",
                "API requests are returning elevated server errors.",
                "critical", "in-progress", "software",
                2, 0
            ),
            Create(
                1004,
                "Email delivery delays",
                "Outbound emails were delayed by the mail queue.",
                "medium", "resolved", "software",
                3, 1, 1
            ),
            Create(
                1005,
                "Printer connectivity failure",
                "Department printer was unreachable.",
                "low", "closed", "hardware",
                5, 0, 2
            ),
            Create(
                1006,
                "Database performance degradation",
                "Database queries experienced unusually high latency.",
                "high", "resolved", "infrastructure",
                6, 3, 3
            ),
            Create(
                1007,
                "Application deployment failure",
                "The latest application deployment failed validation.",
                "high", "resolved", "software",
                8, 4, 4
            ),
            Create(
                1008,
                "Suspicious authentication attempts",
                "Repeated failed login attempts require investigation.",
                "critical", "open", "security",
                4, 4
            ),
            Create(
                1009,
                "Wireless network instability",
                "Intermittent connectivity reported in conference rooms.",
                "medium", "assigned", "network",
                5, 2
            ),
            Create(
                1010,
                "Workstation display issue",
                "An external monitor is not detected.",
                "low", "open", "hardware",
                6, 6
            ),
            Create(
                1011,
                "Storage capacity warning",
                "A shared application server is approaching capacity.",
                "high", "in-progress", "infrastructure",
                2, 1
            ),
            Create(
                1012,
                "Software installation request",
                "Requested software was installed successfully.",
                "low", "closed", "other",
                4, 1, 2
            )
        };

        var seedIds = demoIncidents
            .Select(incident => incident.Id)
            .ToArray();

        var existingIds = await context.Incidents
            .Where(incident => seedIds.Contains(incident.Id))
            .Select(incident => incident.Id)
            .ToListAsync();

        var existingIdSet = existingIds.ToHashSet();

        var missingIncidents = demoIncidents
            .Where(incident => !existingIdSet.Contains(incident.Id))
            .ToList();

        context.Incidents.AddRange(missingIncidents);

        await context.SaveChangesAsync();

        return missingIncidents.Count;
    }
}