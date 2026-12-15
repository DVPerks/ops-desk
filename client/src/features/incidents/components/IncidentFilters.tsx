import type { IncidentFilterValues } from "../types/filters";
import { Search } from "lucide-react";

interface IncidentFiltersProps {
  filters: IncidentFilterValues;
  onChange: (filters: IncidentFilterValues) => void;
}

const labelClasses = "block text-sm font-medium text-slate-700 mb-1";

const selectClasses =
  "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus-visible:outline-2 focus-visible:outline-blue-600";

export function IncidentFilters({ filters, onChange }: IncidentFiltersProps) {
  const hasActiveFilters =
    filters.search !== "" ||
    filters.status !== "all" ||
    filters.priority !== "all" ||
    filters.category !== "all";

  const handleClearFilters = () => {
    onChange({ search: "", status: "all", priority: "all", category: "all" });
  };

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {/* Search */}
      <div>
        <label htmlFor="incident-search" className={labelClasses}>
          Search incidents
        </label>

        <div className="relative">
          <Search
            size={18}
            aria-hidden="true"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />

          <input
            id="incident-search"
            type="search"
            value={filters.search}
            onChange={(event) =>
              onChange({
                ...filters,
                search: event.target.value,
              })
            }
            placeholder="Search incidents..."
            className="w-full rounded-md border border-slate-300 bg-white py-2 pl-10 pr-3 text-sm focus-visible:outline-2 focus-visible:outline-blue-600"
          />
        </div>
      </div>

      {/* Status */}
      <div>
        <label htmlFor="incident-status" className={labelClasses}>
          Status
        </label>

        <select
          id="incident-status"
          value={filters.status}
          onChange={(event) =>
            onChange({
              ...filters,
              status: event.target.value as IncidentFilterValues["status"],
            })
          }
          className={selectClasses}
        >
          <option value="all">All statuses</option>
          <option value="open">Open</option>
          <option value="assigned">Assigned</option>
          <option value="in-progress">In progress</option>
          <option value="resolved">Resolved</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      {/* Priority */}
      <div>
        <label htmlFor="incident-priority" className={labelClasses}>
          Priority
        </label>

        <select
          id="incident-priority"
          value={filters.priority}
          onChange={(event) =>
            onChange({
              ...filters,
              priority: event.target.value as IncidentFilterValues["priority"],
            })
          }
          className={selectClasses}
        >
          <option value="all">All priorities</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      {/* Category */}
      <div>
        <label htmlFor="incident-category" className={labelClasses}>
          Category
        </label>

        <select
          id="incident-category"
          value={filters.category}
          onChange={(event) =>
            onChange({
              ...filters,
              category: event.target.value as IncidentFilterValues["category"],
            })
          }
          className={selectClasses}
        >
          <option value="all">All categories</option>
          <option value="hardware">Hardware</option>
          <option value="software">Software</option>
          <option value="network">Network</option>
          <option value="security">Security</option>
          <option value="infrastructure">Infrastructure</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div className="col-span-full flex justify-end">
        <button
          type="button"
          onClick={handleClearFilters}
          disabled={!hasActiveFilters}
          className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-blue-600"
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
}
