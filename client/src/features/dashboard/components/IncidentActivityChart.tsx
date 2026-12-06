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
} from 'recharts';
interface IncidentActivityChartProps {
  incidents: Incident[];
  now: Date;
}
interface DailyActivity {
  date: string;
  reported: number;
  resolved: number;
}


export function IncidentActivityChart({
  incidents,
  now,
}: IncidentActivityChartProps) {

  const activityData: DailyActivity[] = Array.from(
    { length: 7 },
    (_, index) => {
      const date = new Date(now);

      date.setDate(now.getDate() - (6 - index));

      return {
        date: getLocalDateKey(date),
        reported: 0,
        resolved: 0,
      };
    }
  );


  console.log(activityData);

  
  const activityMap = new Map<string, DailyActivity>(
    activityData.map(day => [day.date, day])
  );
  
  incidents.forEach(incident => {
    const createdDate = getLocalDateKey(
      new Date(incident.createdAt)
    );

    const reportedBucket = activityMap.get(createdDate);

    if (reportedBucket) {
      reportedBucket.reported++;
    }

    if (
      (incident.status === "resolved" || incident.status === "closed") &&
      incident.resolvedAt
    ) {
      const resolvedDate = getLocalDateKey(
        new Date(incident.resolvedAt)
      );

      const resolvedBucket = activityMap.get(resolvedDate);
      
      if (resolvedBucket) {
        resolvedBucket.resolved++;
      }
    }
  });

  console.table(activityData);

  // incidents.forEach(incident => {
  //   const createdDate = getLocalDateKey(
  //     new Date(incident.createdAt)
  //   );

  //   const reportedBucket = activityData.find(
  //     day => day.date === createdDate
  //   );

  //   if (reportedBucket) {
  //     reportedBucket.reported++;
  //   }

  //   if (
  //     (incident.status === "resolved" || incident.status === "closed") &&
  //     incident.resolvedAt
  //   ) {
  //     const resolvedDate = getLocalDateKey(
  //       new Date(incident.resolvedAt)
  //     );

  //     const resolvedBucket = activityData.find(
  //       day => day.date === resolvedDate
  //     );

  //     if (resolvedBucket) {
  //       resolvedBucket.resolved++;
  //     }
  //   }
  // });
  
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-semibold text-slate-900">
        Incident activity
      </h2>
      <ResponsiveContainer width="100%" height={280}>
      <BarChart data={activityData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false}/>
        <XAxis 
          dataKey="date"
          //tickFormatter={formatWeekday}
          tick={{ fill: '#64748b', fontSize: 12 }}
          axisLine={{ stroke: '#e2e8f0' }}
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
          tick={{ fill: '#64748b', fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip />
        <Legend />
        <Bar dataKey="reported" fill="#2563eb" name="Reported" radius={[4, 4, 0, 0]}/>
        <Bar dataKey="resolved" fill="#16a34a" name="Resolved" radius={[4, 4, 0, 0]}/>
      </BarChart>
    </ResponsiveContainer>
    </div>
  );
}