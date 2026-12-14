"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { RepairBadge, StatusBadge } from "@/components/ui/StatusBadge";
import { Tabs } from "@/components/ui/Tabs";
import { useApp } from "@/lib/store";
import { fmtDate } from "@/lib/utils";

export default function MonitoringPage() {
  const { devices, repairs } = useApp();
  const [tab, setTab] = useState("Devices");
  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <h1 className="text-2xl font-extrabold tracking-tight">Monitoring</h1>
      <Tabs tabs={["Devices", "Repairs"]} value={tab} onChange={setTab} />
      <Card dark className="overflow-x-auto !p-0">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="text-white/50"><tr>{(tab === "Devices" ? ["ID", "Device", "Warranty", "Status"] : ["ID", "Device", "Customer", "Issue", "Status"]).map((h) => <th key={h} className="p-3 font-medium">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-white/10">
            {tab === "Devices"
              ? devices.map((d) => <tr key={d.id}><td className="p-3 font-mono text-xs">{d.id}</td><td className="p-3">{d.name}</td><td className="p-3">{fmtDate(d.warrantyEnds)}</td><td className="p-3"><StatusBadge status={d.status} /></td></tr>)
              : repairs.map((r) => <tr key={r.id}><td className="p-3 font-mono text-xs">{r.id}</td><td className="p-3">{r.deviceName}</td><td className="p-3">{r.customer}</td><td className="p-3">{r.issue}</td><td className="p-3"><RepairBadge status={r.status} /></td></tr>)}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
