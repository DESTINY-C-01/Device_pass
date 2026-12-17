import { cn } from "@/lib/motion";

export const inputCls = "w-full rounded-xl border border-navy/10 dark:border-white/10 bg-white dark:bg-night-card px-3 py-2.5 text-sm text-navy dark:text-slate-100 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";

export function Field({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <label className={cn("block text-sm font-medium", className)}>
      <span className="mb-1.5 block text-navy/70 dark:text-slate-300">{label}</span>
      {children}
    </label>
  );
}

export function PrimaryButton({ className, ...p }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={cn("inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-card transition hover:-translate-y-0.5 hover:shadow-lift active:scale-95 disabled:opacity-50 motion-reduce:transform-none", className)} {...p} />;
}

export function GhostButton({ className, ...p }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={cn("inline-flex items-center justify-center gap-2 rounded-xl border border-navy/10 dark:border-white/10 bg-white dark:bg-night-card px-4 py-2.5 text-sm font-semibold text-navy dark:text-slate-100 transition hover:border-brand/40 active:scale-95", className)} {...p} />;
}
