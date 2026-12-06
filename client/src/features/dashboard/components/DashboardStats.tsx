import { useMemo } from "react"
import { 
  FolderOpen, 
  TriangleAlert,
  Clock,
  CircleCheck,
} from "lucide-react";
import { getStartOfWeek } from "../../../utils/date";
import type { Incident } from "../../../types/incident";
import { StatCard } from "./StatCard";

interface DashboardStatsProps {
  incidents: Incident[];
  now: Date;
}

export function DashboardStats({
  incidents,
  now,
}: DashboardStatsProps) {

  const stats = useMemo(() => {
  
    const openIncidents = incidents.filter(
      (incident) => incident.status === "open"
    ).length;

    const inProgressIncidents = incidents.filter(
      (incident) => incident.status === "in-progress"
    ).length;

    const criticalIncidents = incidents.filter(
      (incident) =>
        incident.priority === "critical" &&
        incident.status !== "resolved" &&
        incident.status !== "closed"
    ).length;

  
    return {
      openIncidents,
      inProgressIncidents,
      criticalIncidents,
    };
  }, [incidents]);

  const startOfWeek = getStartOfWeek(now);

  const thisWeekResolvedIncidents = incidents.filter((incident) => {
    const isResolved =
      incident.status === "resolved" ||
      incident.status === "closed";

    if (!isResolved || !incident.resolvedAt) {
      return false;
    }

    const resolvedDate = new Date(incident.resolvedAt);

    if (Number.isNaN(resolvedDate.getTime())) {
      return false;
    }

    return resolvedDate >= startOfWeek && resolvedDate <= now;
  }).length;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Open incidents"
        value={stats.openIncidents}
        icon={FolderOpen}
        variant="blue"
      />

      <StatCard
        label="Critical incidents"
        value={stats.criticalIncidents}
        icon={TriangleAlert}
        variant="red"
      />

      <StatCard
        label="In progress"
        value={stats.inProgressIncidents}
        icon={Clock}
        variant="amber"
      />

      <StatCard
        label="Resolved this week"
        value={thisWeekResolvedIncidents}
        icon={CircleCheck}
        variant="green"
      />
    </div>
  );
}
