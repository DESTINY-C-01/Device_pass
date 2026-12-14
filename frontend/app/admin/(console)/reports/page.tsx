"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { useApp } from "@/lib/store";
import { devicesCsv, download, repairsCsv, techsCsv } from "@/lib/utils";

function Dist({ title, rows }: { title: string; rows: [string, number, string][] }) {
  const total = rows.reduce((s, r) => s + r[1], 0) || 1;
  return (
    <Card dark>
      <h2 className="mb-4 font-semibold">{title}</h2>
      <div className="space-y-3">{rows.map(([label, n, color]) => (
        <div key={label}><div className="mb-1 flex justify-between text-sm"><span className="text-white/70">{label}</span><span>{n}</span></div>
          <div className="h-2 overflow-hidden rounded-full bg-white/10"><motion.div className={`h-full rounded-full ${color}`} initial={{ width: 0 }} whileInView={{ width: `${(n / total) * 100}%` }} viewport={{ once: true }} transition={{ duration: 0.9 }} /></div></div>
      ))}</div>
    </Card>
  );
}

export default function ReportsPage() {
  const { devices, repairs, techs } = useApp();
  const exports: [string, string, () => void][] = [
    ["Repairs", `${repairs.length} records`, () => download("repairs.csv", repairsCsv(repairs), "text/csv")],
    ["Devices", `${devices.length} records`, () => download("devices.csv", devicesCsv(devices), "text/csv")],
    ["Technicians", `${techs.length} records`, () => download("technicians.csv", techsCsv(techs), "text/csv")],
  ];
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <h1 className="text-2xl font-extrabold tracking-tight">Reports & analytics</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <Dist title="Devices by status" rows={[["Active", devices.filter((d) => d.status === "active").length, "bg-success"], ["Under repair", devices.filter((d) => d.status === "under-repair").length, "bg-brand"], ["Warranty expiring", devices.filter((d) => d.status === "warranty-expiring").length, "bg-warning"]]} />
        <Dist title="Repairs by status" rows={[["Requested", repairs.filter((r) => r.status === "requested").length, "bg-warning"], ["In progress", repairs.filter((r) => r.status === "in-progress").length, "bg-brand"], ["Completed", repairs.filter((r) => r.status === "completed").length, "bg-success"]]} />
      </div>
      <Card dark>
        <h2 className="mb-3 font-semibold">Export reports (CSV)</h2>
        <ul className="divide-y divide-white/10">{exports.map(([name, meta, fn]) => (
          <li key={name} className="flex items-center justify-between py-3 text-sm"><span><b>{name}</b> <span className="text-white/50">· {meta}</span></span><button onClick={fn} className="inline-flex items-center gap-2 rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold active:scale-95"><Download size={14} /> Download</button></li>
        ))}</ul>
      </Card>
    </div>
  );
}
