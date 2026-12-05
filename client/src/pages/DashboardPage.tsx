import { DashboardStats } from "../features/dashboard/components/DashboardStats";
import { mockIncidents } from "../data/mockIncidents";


export default function DashboardPage() {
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

      <DashboardStats incidents={mockIncidents} />
    </div>
  );
}