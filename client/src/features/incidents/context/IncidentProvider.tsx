import { useState, useEffect, type ReactNode } from "react";
import { IncidentContext } from "./IncidentContext";
import {
  getIncidents,
  createIncident as createIncidentApi,
  updateIncidentStatus,
  deleteIncident as deleteIncidentApi,
} from "../api/incidentsApi";
import type { Incident, CreateIncidentRequest } from "../../../types/incident";

interface IncidentProviderProps {
  children: ReactNode;
}

export function IncidentProvider({ children }: IncidentProviderProps) {
  // Initialize state
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch incidents when the provider mounts
  useEffect(() => {
    const controller = new AbortController();

    async function loadIncidents() {
      try {
        const data = await getIncidents(controller.signal);

        if (!controller.signal.aborted) {
          setIncidents(data);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            error instanceof Error ? error.message : "Failed to load incidents",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadIncidents();

    return () => controller.abort();
  }, []);

  async function resolveIncident(incidentId: string) {
    const updatedIncident = await updateIncidentStatus(incidentId, "resolved");

    setIncidents((prev) =>
      prev.map((incident) =>
        incident.id === incidentId ? updatedIncident : incident,
      ),
    );
  }

  async function deleteIncident(incidentId: string) {
    await deleteIncidentApi(incidentId);

    setIncidents((prev) =>
      prev.filter((incident) => incident.id !== incidentId),
    );
  }

  async function createIncident(request: CreateIncidentRequest) {
    const newIncident = await createIncidentApi(request);

    setIncidents((prev) => [...prev, newIncident]);

    return newIncident;
  }

  // Expose state and functions to consumer components
  return (
    <IncidentContext.Provider
      value={{
        incidents,
        isLoading,
        error,
        createIncident,
        resolveIncident,
        deleteIncident,
      }}
    >
      {children}
    </IncidentContext.Provider>
  );
}
