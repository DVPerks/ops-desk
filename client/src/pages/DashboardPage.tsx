import { useState, useEffect } from "react";
import { getLocalDateKey } from "../utils/date";
import { mockIncidents } from "../data/mockIncidents";
import { DashboardStats } from "../features/dashboard/components/DashboardStats";
import { RecentIncidents } from "../features/dashboard/components/RecentIncidents";
import { IncidentActivityChart } from "../features/dashboard/components/IncidentActivityChart";
//import type { Incident } from "../types/incident";

export default function DashboardPage() {
  //const [incidents, setIncidents] = useState(mockIncidents);
  const [incidents] = useState(mockIncidents);

  const [now, setNow] = useState(() => new Date());

  const todayKey = getLocalDateKey(now);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setNow(new Date());
    }, 60_000);

    return () => clearInterval(intervalId);
  }, []);

  // function resolveIncident(incidentId: string) {
  //   const timestamp = new Date().toISOString();
  //   setIncidents((prev) => {
  //     return prev.map((incident) => {
  //       if (incident.id === incidentId) {
  //         return {
  //           ...incident,
  //           status: "resolved",
  //           resolvedAt: timestamp,
  //           updatedAt: timestamp,
  //         };
  //       }                                                                                                                                                
  //       return incident;
  //     });
  //   });
  // }

  // function deleteIncident(incidentId: string) {
  //   setIncidents((prev) =>
  //     prev.filter((incident) => incident.id !== incidentId),
  //   );
  // }

  // function createIncident(newIncident: Incident) {
  //   setIncidents((prev) => [...prev, newIncident]);
  // }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>

        <p className="mt-1 text-sm text-slate-600">
          Overview of your team's incidents.
        </p>
      </div>

      <DashboardStats incidents={incidents} now={now} />

      <IncidentActivityChart incidents={incidents} todayKey={todayKey} />

      <RecentIncidents incidents={incidents} />
    </div>
  );
}
