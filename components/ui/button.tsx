import * as React from "react";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "secondary" | "outline" | "success" | "destructive";
};

const base = "inline-flex items-center justify-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  default: "bg-blue-600 text-white hover:bg-blue-500",
  secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300",
  outline: "border border-gray-400 bg-transparent text-gray-200 hover:bg-gray-800",
  success: "bg-green-600 text-white hover:bg-green-500",
  destructive: "bg-red-600 text-white hover:bg-red-500",
};

export function Button({ className = "", variant = "default", children, ...props }: ButtonProps) {
  const v = variants[variant] || variants.default;
  return (
    <button className={`${base} ${v} ${className}`} {...props}>
      {children}
    </button>
  );
}

export default Button;
