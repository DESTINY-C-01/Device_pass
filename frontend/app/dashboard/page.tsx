"use client";

import Link from "next/link";
import { DeviceCard } from "@/components/device/DeviceCard";
import { StatCard } from "@/components/dashboard/StatCard";
import { Card } from "@/components/ui/Card";
import { AnimatedBars } from "@/components/ui/AnimatedBars";
import { Reveal } from "@/components/ui/Reveal";
import { RepairBadge } from "@/components/ui/StatusBadge";
import { useApp } from "@/lib/store";
import { daysLeft, fmtDate, repairsPerMonth } from "@/lib/utils";

export default function OverviewPage() {
  const { devices, repairs, reminders } = useApp();
  const mine = repairs.filter((r) => devices.some((d) => d.id === r.deviceId));
  const expiring = devices.filter((d) => daysLeft(d.warrantyEnds) < 60 && daysLeft(d.warrantyEnds) > 0);
  const stats = [
    { label: "Total devices", value: devices.length, hint: "Registered to your account" },
    { label: "Active warranties", value: devices.filter((d) => daysLeft(d.warrantyEnds) > 0).length, hint: `${expiring.length} expiring within 60 days` },
    { label: "Under repair", value: devices.filter((d) => d.status === "under-repair").length, hint: "Updated live" },
    { label: "Upcoming maintenance", value: reminders.filter((r) => !r.done).length, hint: "Open reminders" },
  ];
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <header><h1 className="text-2xl font-extrabold tracking-tight">Overview</h1><p className="text-sm text-navy/60 dark:text-slate-400">Your devices, warranties and repairs at a glance.</p></header>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map((s, i) => <Reveal key={s.label} delay={i * 0.07}><StatCard stat={s} /></Reveal>)}</section>
      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2"><h2 className="mb-4 font-semibold">Repair activity</h2><AnimatedBars values={repairsPerMonth(mine).values} labels={repairsPerMonth(mine).labels} /></Card>
        <Card>
          <h2 className="mb-3 font-semibold">Warranty alerts</h2>
          {expiring.length === 0 ? <p className="text-sm text-navy/60 dark:text-slate-400">No warranties expiring soon.</p> : expiring.map((d) => (
            <Link key={d.id} href={`/dashboard/devices/${d.id}`} className="flex justify-between border-b border-navy/5 dark:border-white/10 py-2 text-sm last:border-0"><span>{d.name}</span><span className="font-semibold text-warning">{daysLeft(d.warrantyEnds)}d left</span></Link>
          ))}
        </Card>
      </section>
      <section>
        <div className="mb-3 flex items-center justify-between"><h2 className="font-semibold">My devices</h2><Link href="/dashboard/devices" className="text-sm font-medium text-brand dark:text-brand-light">View all</Link></div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{devices.slice(0, 4).map((d, i) => <Reveal key={d.id} delay={i * 0.07}><Link href={`/dashboard/devices/${d.id}`}><DeviceCard device={d} /></Link></Reveal>)}</div>
      </section>
      <Card>
        <h2 className="mb-3 font-semibold">Recent repair activity</h2>
        <ul className="divide-y divide-navy/5 dark:divide-white/10">{mine.slice(0, 4).map((r) => (
          <li key={r.id} className="flex items-center justify-between gap-3 py-3 text-sm"><span><b className="font-semibold">{r.issue}</b> <span className="text-navy/60 dark:text-slate-400">· {r.deviceName} · {fmtDate(r.date)}</span></span><RepairBadge status={r.status} /></li>
        ))}</ul>
      </Card>
    </div>
  );
}
