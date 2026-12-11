import type { Incident } from "../../../types/incident";
import type { IncidentFilterValues } from "../types/filters";

export function filterIncidents(
  incidents: readonly Incident[],
  filters: IncidentFilterValues
): Incident[] {
  const search = filters.search.trim().toLowerCase();

  const matchesSearch = (incident: Incident): boolean => {
    if (!search) return true;

    const searchableFields = [
      incident.id,
      incident.title,
      incident.description,
      incident.assigneeId,
    ];

    return searchableFields.some(
      (field) => typeof field === "string" && field.toLowerCase().includes(search)
    );
  };

  const matchesStatus = (incident: Incident): boolean => {
    return filters.status === "all" ||
      incident.status === filters.status;
  };

  const matchesPriority = (incident: Incident): boolean => {
    return filters.priority === "all" ||
      incident.priority === filters.priority;
  };

  const matchesCategory = (incident: Incident): boolean => {
    return filters.category === "all" ||
      incident.category === filters.category;
  };

  return incidents.filter(
    (incident) =>
      matchesSearch(incident) &&
      matchesStatus(incident) &&
      matchesPriority(incident) &&
      matchesCategory(incident)
  );
}