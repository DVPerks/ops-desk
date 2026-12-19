using OpsDesk.Api.Models;
using OpsDesk.Api.DTOs;

namespace OpsDesk.Api.Services;

public interface IIncidentService
{
    IEnumerable<Incident> GetAll();

    Incident? GetById(string id);

    Incident Create(CreateIncidentRequest request);

    Incident? UpdateStatus(
        string id,
        UpdateIncidentStatusRequest request
    );

    bool Delete(string id);
} 