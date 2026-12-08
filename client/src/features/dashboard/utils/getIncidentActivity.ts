import type { Incident } from "../../../types/incident";
import { getLocalDateKey } from "../../../utils/date";

interface DailyActivity {
  date: string;
  reported: number;
  resolved: number;
}

export function getIncidentActivity(
  incidents: readonly Incident[],
  todayKey: string,
): DailyActivity[] {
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
}