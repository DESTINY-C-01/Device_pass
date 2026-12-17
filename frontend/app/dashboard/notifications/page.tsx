"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Wrench } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { useApp } from "@/lib/store";
import { daysLeft, repairLabel } from "@/lib/utils";

export default function NotificationsPage() {
  const { devices, repairs } = useApp();
  const items = [
    ...devices.filter((d) => daysLeft(d.warrantyEnds) < 60 && daysLeft(d.warrantyEnds) > 0).map((d) => ({ id: `w-${d.id}`, warn: true, text: `${d.name} warranty ends in ${daysLeft(d.warrantyEnds)} days` })),
    ...repairs.filter((r) => devices.some((d) => d.id === r.deviceId) && r.status !== "completed").map((r) => ({ id: r.id, warn: false, text: `${r.deviceName}: ${r.issue} is ${repairLabel[r.status].toLowerCase()}` })),
  ];
  return (
    <div className="mx-auto max-w-2xl space-y-3">
      <h1 className="text-2xl font-extrabold tracking-tight">Notifications</h1>
      {items.length === 0 && <p className="text-navy/60 dark:text-slate-400">You're all caught up.</p>}
      {items.map((n, i) => (
        <motion.div key={n.id} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}>
          <Card className="flex items-center gap-3 !p-4">{n.warn ? <AlertTriangle className="text-warning" size={18} /> : <Wrench className="text-brand dark:text-brand-light" size={18} />}<span className="text-sm">{n.text}</span></Card>
        </motion.div>
      ))}
    </div>
  );
}
