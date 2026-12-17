"use client";

import { Card } from "@/components/ui/Card";
import { RepairBadge } from "@/components/ui/StatusBadge";
import { Reveal } from "@/components/ui/Reveal";
import { useApp } from "@/lib/store";
import { fmtDate } from "@/lib/utils";

export default function RepairsPage() {
  const { repairs, devices } = useApp();
  const mine = repairs.filter((r) => devices.some((d) => d.id === r.deviceId));
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-2xl font-extrabold tracking-tight">Repair history</h1>
      {mine.length === 0 && <p className="text-navy/60 dark:text-slate-400">No repairs yet.</p>}
      {mine.map((r, i) => (
        <Reveal key={r.id} delay={i * 0.05}><Card><div className="flex items-start justify-between gap-3"><div><p className="font-semibold">{r.issue}</p><p className="text-sm text-navy/60 dark:text-slate-400">{r.deviceName} · {fmtDate(r.date)} · {r.id}</p></div><RepairBadge status={r.status} /></div>{r.notes.length > 0 && <ul className="mt-3 list-disc pl-5 text-sm text-navy/70 dark:text-slate-300">{r.notes.map((n, k) => <li key={k}>{n}</li>)}</ul>}</Card></Reveal>
      ))}
    </div>
  );
}
