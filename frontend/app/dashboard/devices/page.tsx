"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { DeviceCard } from "@/components/device/DeviceCard";
import { inputCls } from "@/components/ui/Field";
import { Reveal } from "@/components/ui/Reveal";
import { useApp } from "@/lib/store";

export default function DevicesPage() {
  const { devices } = useApp();
  const [q, setQ] = useState("");
  const list = devices.filter((d) => `${d.name} ${d.brand} ${d.id} ${d.category}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold tracking-tight">My devices</h1>
        <div className="relative w-full sm:w-72"><Search size={16} className="absolute left-3 top-3 text-navy/40 dark:text-slate-400" /><input className={`${inputCls} pl-9`} placeholder="Search devices" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search devices" /></div>
      </header>
      {list.length === 0 ? <p className="text-navy/60 dark:text-slate-400">No devices match your search.</p> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{list.map((d, i) => <Reveal key={d.id} delay={i * 0.05}><Link href={`/dashboard/devices/${d.id}`}><DeviceCard device={d} /></Link></Reveal>)}</div>
      )}
    </div>
  );
}
