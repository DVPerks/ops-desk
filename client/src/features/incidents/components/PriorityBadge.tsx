import type { IncidentPriority } from "../../../types/incident";
import { Badge, type BadgeVariant } from "../../../components/ui/Badge";

interface PriorityBadgeProps {
  priority: IncidentPriority;
}

const priorityConfig: Record<
  IncidentPriority,
  { label: string; variant: BadgeVariant }
> = {
  critical: { label: "Critical", variant: "red" },
  high: { label: "High", variant: "orange" },
  medium: { label: "Medium", variant: "blue" },
  low: { label: "Low", variant: "gray" },
};

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const config = priorityConfig[priority];

  return <Badge label={config.label} variant={config.variant} />;
}
