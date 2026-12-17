import type { Stat } from "@/lib/types";
import { CountUp } from "@/components/ui/CountUp";
import { cn } from "@/lib/motion";

export function StatCard({ stat, dark }: { stat: Stat; dark?: boolean }) {
  return (
    <div className={cn("rounded-2xl border p-5 transition hover:-translate-y-0.5 motion-reduce:transform-none", dark ? "border-white/10 bg-white/5 hover:border-brand/50" : "border-navy/5 dark:border-white/10 bg-white dark:bg-night-card shadow-card hover:shadow-lift")}>
      <p className={cn("text-sm", dark ? "text-white/60" : "text-navy/60 dark:text-slate-400")}>{stat.label}</p>
      <p className="mt-2 text-4xl font-extrabold tracking-tight"><CountUp value={stat.value} /></p>
      <p className={cn("mt-1 text-xs", dark ? "text-white/40" : "text-navy/50 dark:text-slate-400")}>{stat.hint}</p>
    </div>
  );
}
