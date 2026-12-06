export type BadgeVariant =
  | "blue"
  | "amber"
  | "orange"
  | "red"
  | "green"
  | "gray"
  | "violet";

const variantClasses: Record<BadgeVariant, string> = {
  blue: "bg-blue-100 text-blue-800",
  amber: "bg-amber-100 text-amber-800",
  orange: "bg-orange-100 text-orange-800",
  red: "bg-red-100 text-red-800",
  green: "bg-green-100 text-green-800",
  gray: "bg-slate-100 text-slate-600",
  violet: "bg-violet-100 text-violet-800",
};

interface BadgeProps {
  label: string;
  variant: BadgeVariant;
}

export function Badge({ label, variant }: BadgeProps) {
  return (
    <span
      className=
        {`
          inline-flex items-center rounded-full px-2.5 py-1
          text-xs font-medium whitespace-nowrap
          ${variantClasses[variant]}
        `}
    >
      {label}
    </span>
  );
}
