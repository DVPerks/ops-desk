import { createContext } from "react";
import type { Incident } from "../../../types/incident";

export interface IncidentContextValue {
  incidents: Incident[];
  createIncident: (incident: Incident) => void;
  resolveIncident: (incidentId: string) => void;
  deleteIncident: (incidentId: string) => void;
}

export const IncidentContext = createContext<
  IncidentContextValue | undefined
>(undefined);