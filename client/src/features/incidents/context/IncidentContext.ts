import { createContext } from "react";
import type { Incident, CreateIncidentRequest } from "../../../types/incident";

interface IncidentContextValue {
  incidents: Incident[];
  isLoading: boolean;
  error: string | null;

  createIncident: (request: CreateIncidentRequest) => Promise<Incident>;

  resolveIncident: (incidentId: string) => Promise<void>;

  deleteIncident: (incidentId: string) => Promise<void>;
}

export const IncidentContext = createContext<IncidentContextValue | undefined>(
  undefined,
);
