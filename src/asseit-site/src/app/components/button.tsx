import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "sun";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  external?: boolean;
  variant?: Variant;
  className?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-offset-4";

const variants: Record<Variant, string> = {
  primary: "bg-brand-600 text-white shadow-soft hover:bg-brand-700",
  sun: "bg-yellow-400 text-navy-950 shadow-soft hover:bg-yellow-300",
  secondary:
    "bg-white/10 text-white ring-1 ring-inset ring-white/40 backdrop-blur hover:bg-white/20",
  ghost: "bg-navy-900 text-white hover:bg-navy-800",
};

export default function Button({
  children,
  href,
  external,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${className}`;
  return (
    <a
      href={href}
      className={cls}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
