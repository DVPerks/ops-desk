using OpsDesk.Api.Models;
using OpsDesk.Api.DTOs;

namespace OpsDesk.Api.Services;

public interface IIncidentService
{
  Task<IEnumerable<Incident>> GetAllAsync(
    CancellationToken cancellationToken
  );

  Task<Incident?> GetByIdAsync(
    string id,
    CancellationToken cancellationToken
  );

  Task<Incident?> CreateAsync(
    CreateIncidentRequest request,
    CancellationToken cancellationToken
  );

  Task<Incident?> UpdateStatusAsync(
    string id,
    UpdateIncidentStatusRequest request,
    CancellationToken cancellationToken
  );

  Task<bool> DeleteAsync(
    string id,
    CancellationToken cancellationToken
  );
}