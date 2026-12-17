"use client";

import { Check } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { useApp } from "@/lib/store";
import { fmtDate } from "@/lib/utils";

export default function RemindersPage() {
  const { reminders, toggleReminder } = useApp();
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-2xl font-extrabold tracking-tight">Maintenance reminders</h1>
      <Card className="divide-y divide-navy/5 dark:divide-white/10 !p-0">
        {reminders.map((r) => (
          <button key={r.id} onClick={() => toggleReminder(r.id)} className="flex w-full items-center gap-3 p-4 text-left transition hover:bg-brand-soft/40 dark:hover:bg-brand/20">
            <span className={`grid h-6 w-6 place-items-center rounded-full border ${r.done ? "border-success bg-success text-white" : "border-navy/20 dark:border-white/20"}`}>{r.done && <Check size={14} />}</span>
            <span className={r.done ? "text-navy/40 dark:text-slate-400 line-through" : ""}>{r.title}</span>
            <span className="ml-auto text-xs text-navy/50 dark:text-slate-400">{fmtDate(r.due)}</span>
          </button>
        ))}
      </Card>
    </div>
  );
}
