import { useMemo, memo } from "react";
import type { Incident } from "../../../types/incident";
import { formatLocalDate } from "../../../utils/date";
import { getIncidentActivity } from "../utils/getIncidentActivity";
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

export const IncidentActivityChart = memo(function IncidentActivityChart({
  incidents,
  todayKey,
}: IncidentActivityChartProps) {
  const activityData = useMemo(
    () => getIncidentActivity(incidents, todayKey),
    [incidents, todayKey],
  );

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6">
      <div className="flex justify-between mb-3">
        <h2 className="text-lg font-semibold text-slate-900">
          Incident activity
        </h2>
        <span className="text-slate-600 text-xs">Last 7 days</span>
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
            tick={{ fill: "#64748b", fontSize: 12 }}
            axisLine={{ stroke: "#e2e8f0" }}
            tickLine={false}
            tickFormatter={(value: string) =>
              formatLocalDate(value, { weekday: "short" })
            }
          />
          <YAxis
            allowDecimals={false}
            tick={{ fill: "#64748b", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            labelFormatter={(value) =>
              typeof value === "string"
                ? formatLocalDate(value, {
                    weekday: "long",
                    month: "short",
                    day: "numeric",
                  })
                : value
            }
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
      <details className="mt-4 border-t border-slate-200 pt-4">
        <summary
          className="cursor-pointer rounded-sm text-sm font-medium 
          text-slate-600 hover:text-slate-900
          focus-visible:outline-2 focus-visible:outline-offset-2
        focus-visible:outline-blue-600"
        >
          View activity data
        </summary>
        <div className="mt-3 overflow-x-auto rounded-md border border-slate-200">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">
              Daily reported and resolved incidents over the last seven days
            </caption>
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">
                  Date
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 font-medium text-right tabular-nums"
                >
                  Reported
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 font-medium text-right tabular-nums"
                >
                  Resolved
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              {activityData.map((day) => (
                <tr key={day.date} className="hover:bg-slate-50">
                  <th scope="row" className="px-4 py-3">
                    {formatLocalDate(day.date, {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })}
                  </th>
                  <td className="px-4 py-3 text-right tabular-nums">
                    {day.reported}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">
                    {day.resolved}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
});
