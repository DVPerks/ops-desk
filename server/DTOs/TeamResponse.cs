namespace OpsDesk.Api.DTOs;

public record TeamResponse(
    string Id,
    string Name,
    string Description,
    int MemberCount
);