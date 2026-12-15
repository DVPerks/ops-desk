import type { Incident } from "../../types/incident";

export function createTestIncident(overrides: Partial<Incident> = {}): Incident {
  return {
    id: "INC-1003",
    title: "Printer connection failure",
    description:
      "The finance department printer is not reachable from employee workstations.",
    priority: "low",
    category: "hardware",
    status: "open",
    reporterId: "USR-002",
    assigneeId: "USR-004",
    teamId: "TEAM-002",
    createdAt: "2026-12-04T14:00:00Z",
    updatedAt: "2026-12-06T14:20:00Z",
    resolvedAt: null,
    ...overrides,
  };
}