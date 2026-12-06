import type { IncidentStatus } from "../../../types/incident";
import { Badge, type BadgeVariant } from "../../../components/ui/Badge";

interface StatusBadgeProps {
  status: IncidentStatus;
}

const statusConfig: Record<
  IncidentStatus,
  { label: string; variant: BadgeVariant }
> = {
  open: { label: "Open", variant: "blue" },
  assigned: { label: "Assigned", variant: "violet" },
  "in-progress": { label: "In Progress", variant: "amber" },
  resolved: { label: "Resolved", variant: "green" },
  closed: { label: "Closed", variant: "gray" },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];

  return <Badge label={config.label} variant={config.variant} />;
}
