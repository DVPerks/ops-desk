import type { Incident, CreateIncidentRequest } from "../../../types/incident";

const INCIDENTS_URL = "/api/incidents";

async function request(url: string, options?: RequestInit): Promise<Response> {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`Incident request failed: ${response.status}`);
  }

  return response;
}

export async function getIncidents(signal?: AbortSignal): Promise<Incident[]> {
  const response = await request(INCIDENTS_URL, { signal });
  return response.json();
}

export async function createIncident(
  incident: CreateIncidentRequest,
): Promise<Incident> {
  const response = await request(INCIDENTS_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(incident),
  });

  return response.json();
}

export async function updateIncidentStatus(
  id: string,
  status: Incident["status"],
): Promise<Incident> {
  const response = await request(
    `${INCIDENTS_URL}/${encodeURIComponent(id)}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    },
  );

  return response.json();
}

export async function deleteIncident(id: string): Promise<void> {
  await request(`${INCIDENTS_URL}/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}
