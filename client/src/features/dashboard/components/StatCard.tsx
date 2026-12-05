import { type LucideIcon } from "lucide-react";

type StatCardVariant = "blue" | "amber" | "red" | "green";

interface StatCardProps {
  label: string;
  value: number;
  icon: LucideIcon;
  variant: StatCardVariant;
}

const variantClasses: Record<StatCardVariant, string> = {
  blue: "bg-blue-100 text-blue-600",
  amber: "bg-amber-100 text-amber-700",
  red: "bg-red-100 text-red-600",
  green: "bg-green-100 text-green-700",
};

export function StatCard({label, value, icon: Icon, variant}: StatCardProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-slate-600">
          {label}
        </span>

        <div className={`rounded-lg p-2 ${variantClasses[variant]}`}>
          <Icon size={20} aria-hidden="true" />
        </div>
      </div>

      <p className="mt-2 text-3xl font-bold text-slate-900">
        {value}
      </p>
    </div>
  );
}
