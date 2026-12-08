import { useMemo, memo } from "react";
import type { Incident } from "../../../types/incident";
import { getLocalDateKey } from "../../../utils/date";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
interface IncidentActivityChartProps {
  incidents: Incident[];
  todayKey: string;
}
interface DailyActivity {
  date: string;
  reported: number;
  resolved: number;
}

export const IncidentActivityChart = memo(function IncidentActivityChart({
  incidents,
  todayKey,
}: IncidentActivityChartProps) {
  const activityData = useMemo(() => {
    const today = new Date(`${todayKey}T00:00:00`);

    const data: DailyActivity[] = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(today);

      date.setDate(today.getDate() - (6 - index));

      return {
        date: getLocalDateKey(date),
        reported: 0,
        resolved: 0,
      };
    });

    const activityMap = new Map<string, DailyActivity>(
      data.map((day) => [day.date, day]),
    );

    incidents.forEach((incident) => {
      const createdDate = getLocalDateKey(new Date(incident.createdAt));

      const reportedBucket = activityMap.get(createdDate);

      if (reportedBucket) {
        reportedBucket.reported++;
      }

      if (
        (incident.status === "resolved" || incident.status === "closed") &&
        incident.resolvedAt
      ) {
        const resolvedDate = getLocalDateKey(new Date(incident.resolvedAt));

        const resolvedBucket = activityMap.get(resolvedDate);

        if (resolvedBucket) {
          resolvedBucket.resolved++;
        }
      }
    });

    return data;
  }, [incidents, todayKey]);

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6">
      <div className="flex justify-between mb-3">
        <h2 className="text-lg font-semibold text-slate-900">
          Incident activity
        </h2>
        <span className="text-slate-400 text-xs">Last 7 days</span>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={activityData}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#e2e8f0"
            vertical={false}
          />
          <XAxis
            dataKey="date"
            //tickFormatter={formatWeekday}
            tick={{ fill: "#64748b", fontSize: 12 }}
            axisLine={{ stroke: "#e2e8f0" }}
            tickLine={false}
            tickFormatter={(value: string) => {
              const date = new Date(`${value}T00:00:00`);

              return date.toLocaleDateString("en-US", {
                weekday: "short",
              });
            }}
          />
          <YAxis
            allowDecimals={false}
            tick={{ fill: "#64748b", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip 
            labelFormatter={(value) => {
              const date = new Date(`${value}T00:00:00`);

              return date.toLocaleDateString("en-US", {
                weekday: "long",
                month: "short",
                day: "numeric",
              });
            }}
          />
          <Legend iconType="circle" />
          <Bar
            dataKey="reported"
            fill="#2563eb"
            name="Reported"
            radius={[4, 4, 0, 0]}
          />
          <Bar
            dataKey="resolved"
            fill="#16a34a"
            name="Resolved"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
});