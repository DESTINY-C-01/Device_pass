import { cn } from "@/lib/motion";

export function Card({ dark, className, children }: { dark?: boolean; className?: string; children: React.ReactNode }) {
  return <div className={cn("rounded-2xl border p-5", dark ? "border-white/10 bg-white/5" : "border-navy/5 dark:border-white/10 bg-white dark:bg-night-card shadow-card", className)}>{children}</div>;
}
