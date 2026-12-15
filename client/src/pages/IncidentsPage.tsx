import { useState, useMemo } from "react";
import { useIncidents } from "../features/incidents/hooks/useIncidents";
import { IncidentTable } from "../features/incidents/components/IncidentTable";
import type { IncidentFilterValues } from "../features/incidents/types/filters";
import { filterIncidents } from "../features/incidents/utils/filterIncidents";
import { IncidentFilters } from "../features/incidents/components/IncidentFilters";
import { Plus } from "lucide-react";

export default function IncidentsPage() {
  const { incidents } = useIncidents();

  const [filters, setFilters] = useState<IncidentFilterValues>({
    search: "",
    status: "all",
    priority: "all",
    category: "all",
  });

  const filteredIncidents = useMemo(
    () => filterIncidents(incidents, filters),
    [incidents, filters]
  );

  const isFiltered =
  filters.search.trim() !== "" ||
  filters.status !== "all" ||
  filters.priority !== "all" ||
  filters.category !== "all";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Incidents</h1>

          <p className="mt-1 text-sm text-slate-600">
            View and manage your team's reported incidents.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-md 
          bg-blue-600 px-4 py-2 text-sm font-medium 
          text-white hover:bg-blue-700
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-blue-600
          disabled:opacity-50
          disabled:cursor-not-allowed"
        >
          <Plus size={18} aria-hidden="true" /> New incident
        </button>
      </div>

      <IncidentFilters
        filters={filters}
        onChange={setFilters}
      />

      <span className="text-sm text-slate-600" role="status">
        Showing {filteredIncidents.length} of {incidents.length} incidents
      </span>

      <IncidentTable incidents={filteredIncidents} isFiltered={isFiltered && incidents.length > 0}/>
    </div>
  );
}
