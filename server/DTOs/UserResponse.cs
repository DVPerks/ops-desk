namespace OpsDesk.Api.DTOs;

public record UserResponse(
    string Id,
    string DisplayName,
    string Email
);