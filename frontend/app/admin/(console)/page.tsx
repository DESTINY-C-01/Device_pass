"use client";

import { Download } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { AnimatedBars } from "@/components/ui/AnimatedBars";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { useApp } from "@/lib/store";
import { download, fmtDate, repairsCsv, repairsPerMonth } from "@/lib/utils";

export default function AdminOverview() {
  const { devices, repairs, techs, users } = useApp();
  const chart = repairsPerMonth(repairs);
  const stats = [
    { label: "Users", value: users.length, hint: "All roles" },
    { label: "Verified technicians", value: techs.filter((t) => t.verified).length, hint: `${techs.filter((t) => !t.verified).length} pending` },
    { label: "Devices", value: devices.length, hint: "Registered" },
    { label: "Open repairs", value: repairs.filter((r) => r.status !== "completed").length, hint: "Across platform" },
  ];
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="text-2xl font-extrabold tracking-tight">Admin overview</h1><p className="text-sm text-white/60">Platform health and activity.</p></div>
        <button onClick={() => download("repairs-report.csv", repairsCsv(repairs), "text/csv")} className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 active:scale-95"><Download size={16} /> Export report</button>
      </header>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map((s, i) => <Reveal key={s.label} delay={i * 0.07}><StatCard stat={s} dark /></Reveal>)}</section>
      <section className="grid gap-4 lg:grid-cols-3">
        <Card dark className="lg:col-span-2"><h2 className="mb-4 font-semibold">Repairs per month</h2><AnimatedBars values={chart.values} labels={chart.labels} /></Card>
        <Card dark><h2 className="mb-3 font-semibold">System activity</h2><ul className="space-y-3 text-sm">{repairs.slice(0, 5).map((r) => <li key={r.id} className="flex justify-between gap-2"><span className="text-white/80">{r.id} · {r.deviceName}</span><span className="shrink-0 text-white/40">{fmtDate(r.date)}</span></li>)}{repairs.length === 0 && <li className="text-white/50">No activity yet.</li>}</ul></Card>
      </section>
    </div>
  );
}
