import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
};

export default function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const base = "btn";
  const ghost = "border border-slate-600 bg-transparent text-[var(--text)]";
  const cls = variant === "primary" ? base : `${ghost} ${base}`;
  return <button className={`${cls} ${className}`} {...props} />;
}
