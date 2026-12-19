using System.ComponentModel.DataAnnotations;

namespace OpsDesk.Api.DTOs;

public class CreateIncidentRequest
{
    [Required]
    public string Title { get; set; } = string.Empty;

    [Required]
    public string Description { get; set; } = string.Empty;

    [Required]
    [RegularExpression("^(critical|high|medium|low)$")]
    public string Priority { get; set; } = string.Empty;

    [Required]
    [RegularExpression("^(hardware|software|network|security|infrastructure|other)$")]
    public string Category { get; set; } = string.Empty;

    [Required]
    public string ReporterId { get; set; } = string.Empty;
}