import type {
  IncidentStatus,
  IncidentPriority,
  IncidentCategory,
} from "../../../types/incident";

export interface IncidentFilterValues {
  search: string;
  status: IncidentStatus | "all";
  priority: IncidentPriority | "all";
  category: IncidentCategory | "all";
}