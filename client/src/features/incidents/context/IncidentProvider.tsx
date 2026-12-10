import { useState, type ReactNode } from "react";
import { IncidentContext } from "./IncidentContext";
import { mockIncidents } from "../../../data/mockIncidents";
import type { Incident } from "../../../types/incident";

interface IncidentProviderProps {
  children: ReactNode;
}

export function IncidentProvider({ children }: IncidentProviderProps) {
  const [incidents, setIncidents] = useState(mockIncidents);

  function resolveIncident(incidentId: string) {
    const timestamp = new Date().toISOString();
    setIncidents((prev) => {
      return prev.map((incident) => {
        if (incident.id === incidentId) {
          return {
            ...incident,
            status: "resolved",
            resolvedAt: timestamp,
            updatedAt: timestamp,
          };
        }
        return incident;
      });
    });
  }

  function deleteIncident(incidentId: string) {
    setIncidents((prev) =>
      prev.filter((incident) => incident.id !== incidentId),
    );
  }

  function createIncident(newIncident: Incident) {
    setIncidents((prev) => [...prev, newIncident]);
  }

  return (
    <IncidentContext.Provider
      value={{
        incidents,
        createIncident,
        resolveIncident,
        deleteIncident,
      }}
    >
      {children}
    </IncidentContext.Provider>
  );
}
