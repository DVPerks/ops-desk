import { useMemo } from "react";
import type { Incident } from "../../../types/incident";
import { PriorityBadge } from "./PriorityBadge";
import { StatusBadge } from "./StatusBadge";
import { Inbox, SearchX } from "lucide-react";
import { formatLocalDate, getLocalDateKey } from "../../../utils/date";
import { Link } from "react-router";
import { Card, CardContent } from "../../../components/ui/Card";

interface IncidentTableProps {
  incidents: Incident[];
  isFiltered: boolean;
}

export function IncidentTable({ incidents, isFiltered }: IncidentTableProps) {
  const sortedIncidents = useMemo(() => {
    return [...incidents].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }, [incidents]);

  const EmptyIcon = isFiltered ? SearchX : Inbox;

  return (
    <Card>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Reported incidents</caption>
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-4 py-3">
                  Incident
                </th>
                <th scope="col" className="px-4 py-3">
                  Category
                </th>
                <th scope="col" className="px-4 py-3">
                  Priority
                </th>
                <th scope="col" className="px-4 py-3">
                  Status
                </th>
                <th scope="col" className="px-4 py-3">
                  Created
                </th>
                <th scope="col" className="px-4 py-3">
                  Assignee
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {sortedIncidents.length !== 0 ? (
                sortedIncidents.map((incident) => (
                  <tr
                    key={incident.id}
                    className="align-middle hover:bg-slate-50"
                  >
                    <td className="px-4 py-3">
                      <Link
                        to={`/incidents/${incident.id}`}
                        className="font-medium text-blue-600 hover:underline
                          focus-visible:outline-2 focus-visible:outline-blue-600"
                      >
                        {incident.title}
                      </Link>

                      <div className="mt-1 text-xs text-slate-500">
                        {incident.id}
                      </div>
                    </td>
                    <td className="px-4 py-3 capitalize">
                      {incident.category}
                    </td>
                    <td className="px-4 py-3">
                      <PriorityBadge priority={incident.priority} />
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={incident.status} />
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {formatLocalDate(
                        getLocalDateKey(new Date(incident.createdAt)),
                        {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        },
                      )}
                    </td>
                    <td
                      className={`px-4 py-3 ${incident.assigneeId ? "" : "text-slate-500"}`}
                    >
                      {incident.assigneeId ?? "Unassigned"}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-12 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <EmptyIcon
                        size={30}
                        aria-hidden="true"
                        className="text-slate-400"
                      />

                      <div className="text-sm font-medium text-slate-700">
                        {isFiltered
                          ? "No matching incidents"
                          : "No incidents yet"}
                      </div>

                      <div className="text-xs text-slate-500">
                        {isFiltered
                          ? "Try adjusting your search or filters."
                          : "New incidents will appear here once they are reported."}
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
