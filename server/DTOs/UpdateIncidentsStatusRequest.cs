using System.ComponentModel.DataAnnotations;

namespace OpsDesk.Api.DTOs;

public class UpdateIncidentStatusRequest
{
    [Required]
    [RegularExpression("^(open|assigned|in-progress|resolved|closed)$")]
    public string Status { get; set; } = string.Empty;
}