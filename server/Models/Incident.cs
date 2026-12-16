namespace OpsDesk.Api.Models;

public class Incident
{
    public required string Id { get; set; }
    public required string Title { get; set; }
    public required string Description { get; set; }
    public required string Priority { get; set; }
    public required string Status { get; set; }
    public required string Category { get; set; }
    public required string ReporterId { get; set; }
    public string? AssigneeId { get; set; }
    public string? TeamId { get; set; }
    public DateTimeOffset CreatedAt { get; set; }
    public DateTimeOffset UpdatedAt { get; set; }
    public DateTimeOffset? ResolvedAt { get; set; }
}
