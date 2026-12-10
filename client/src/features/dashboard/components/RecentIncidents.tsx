import { useMemo } from "react"
import { Link } from "react-router";
import type { Incident } from "../../../types/incident";
import { PriorityBadge } from "../../incidents/components/PriorityBadge";
import { StatusBadge } from "../../incidents/components/StatusBadge";
import { ArrowRight, Inbox } from "lucide-react";
interface RecentIncidentsProps {
  incidents: Incident[];
}

export function RecentIncidents({ incidents }: RecentIncidentsProps) {

  const recentIncidents = useMemo(() => {
    return [...incidents]
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
      )
      .slice(0, 5);
  }, [incidents]);


  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900">Recent incidents</h2>
        <Link
          to="/incidents"
          className="inline-flex items-center gap-1
            text-sm font-medium text-blue-600 hover:text-blue-700
            rounded-sm focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-blue-600"
        >
          View all
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>

      <div className="overflow-x-auto mt-4">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Recent incidents</caption>
          <thead className="bg-slate-50">
            <tr>
              <th scope="col" className="px-4 py-3">Incident</th>
              <th scope="col" className="px-4 py-3">Priority</th>
              <th scope="col" className="px-4 py-3">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200">
            {(recentIncidents.length !== 0) ? 
            (recentIncidents.map((incident) => (
              <tr 
                key={incident.id} 
                className="align-middle hover:bg-slate-50"
              >
                <td className="px-4 py-3">
                  <div className="font-medium text-slate-900">
                    {incident.title}
                  </div>

                  <div className="mt-1 text-xs text-slate-500">
                    {incident.id}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <PriorityBadge priority={incident.priority} />
                </td>

                <td className="px-4 py-3">
                  <StatusBadge status={incident.status} />
                </td>
              </tr>
            )))
            : 
            (
              <tr>
                <td 
                  colSpan={3}
                  className="py-12 text-center"  
                >
                  <div className="flex flex-col items-center gap-2">
                    <Inbox size={30} aria-hidden="true" className="text-slate-400"/>

                    <div className="text-sm font-medium text-slate-700">
                      No incidents yet
                    </div>

                    <div className="text-xs text-slate-500">
                      New Incidents will appear here once they are reported
                    </div>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
