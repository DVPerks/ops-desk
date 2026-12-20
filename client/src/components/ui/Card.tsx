import type { ComponentProps } from "react";

type CardProps = ComponentProps<"div">;

export function Card({
  children,
  className = "",
  ...props
}: CardProps) {
  return (
    <div
      {...props}
      className={`
        overflow-hidden rounded-xl border
        border-slate-200 bg-white shadow-sm
        ${className}
      `}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  children,
  className = "",
  ...props
}: CardProps) {
  return (
    <div
      {...props}
      className={`
        flex items-center gap-2 border-b
        border-slate-200 px-6 py-4
        ${className}
      `}
    >
      {children}
    </div>
  );
}

export function CardContent({
  children,
  className = "",
  ...props
}: CardProps) {
  return (
    <div
      {...props}
      className={`p-6 ${className}`}
    >
      {children}
    </div>
  );
}