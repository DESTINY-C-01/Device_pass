import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/motion";

type Variant = "primary" | "ghost";

const styles: Record<Variant, string> = {
  primary: "bg-brand text-white shadow-card hover:shadow-lift hover:-translate-y-0.5",
  ghost: "border border-navy/10 dark:border-white/10 bg-white dark:bg-night-card text-navy dark:text-slate-100 hover:border-brand/40 hover:-translate-y-0.5",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition duration-200 active:scale-95 motion-reduce:transition-none motion-reduce:transform-none";

interface ButtonLinkProps extends ComponentProps<typeof Link> {
  variant?: Variant;
}

export function ButtonLink({ variant = "primary", className, ...props }: ButtonLinkProps) {
  return <Link className={cn(base, styles[variant], className)} {...props} />;
}
