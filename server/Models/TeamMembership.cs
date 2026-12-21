namespace OpsDesk.Api.Models;

public class TeamMembership
{
    public required string UserId { get; set; }

    public required string TeamId { get; set; }
}