import type { ComponentProps } from "react";

type ButtonVariant = "primary" | "secondary" | "danger";

interface ButtonProps extends ComponentProps<"button"> {
  variant?: ButtonVariant;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-blue-600 text-white enabled:hover:bg-blue-700",
  secondary: "border border-slate-300 bg-white text-slate-700 enabled:hover:bg-slate-50",
  danger: "border border-red-200 bg-white text-red-700 enabled:hover:bg-red-50",
};

export function Button({
  variant = "primary",
  type = "button",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={`
        inline-flex items-center justify-center gap-2
        rounded-lg px-4 py-2.5 text-sm font-medium
        transition-colors
        focus-visible:outline-2 focus-visible:outline-offset-2
        focus-visible:outline-blue-600
        disabled:cursor-not-allowed disabled:opacity-50
        ${variantClasses[variant]}
        ${className}
      `}
    >
      {children}
    </button>
  );
}