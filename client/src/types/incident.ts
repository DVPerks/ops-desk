export type ISODateString = string;

export type IncidentPriority = "critical" | "high" | "medium" | "low";
export type IncidentStatus = "open" | "assigned" | "in-progress" | "resolved" | "closed";
export type IncidentCategory = "hardware" | "software" | "network" | "security" | "infrastructure" | "other";

export interface Incident {
  id: string;
  title: string;
  description: string;
  priority: IncidentPriority;
  status: IncidentStatus;
  category: IncidentCategory;
  reporterId: string;
  assigneeId: string | null;
  teamId: string | null;
  createdAt: ISODateString;
  updatedAt: ISODateString;
  resolvedAt: ISODateString | null;
}