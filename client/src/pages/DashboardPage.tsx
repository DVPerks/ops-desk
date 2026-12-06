import { useState, useEffect } from "react";

import { mockIncidents } from "../data/mockIncidents";
import { DashboardStats } from "../features/dashboard/components/DashboardStats";
import { RecentIncidents } from "../features/dashboard/components/RecentIncidents";
import { IncidentActivityChart } from "../features/dashboard/components/IncidentActivityChart";


export default function DashboardPage() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setNow(new Date());
    }, 60_000);

    return () => clearInterval(intervalId);
  }, []);


  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Dashboard
        </h1>

        <p className="mt-1 text-sm text-slate-600">
          Overview of your team's incidents.
        </p>
      </div>

      <DashboardStats incidents={mockIncidents} now={now}/>

      <IncidentActivityChart incidents={mockIncidents} now={now}/>

      <RecentIncidents incidents={mockIncidents}/>
    </div>
  );
}