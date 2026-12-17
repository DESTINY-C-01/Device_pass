"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { useApp } from "@/lib/store";
import { daysLeft, fmtDate } from "@/lib/utils";

export default function WarrantyPage() {
  const { devices } = useApp();
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-2xl font-extrabold tracking-tight">Warranty tracking</h1>
      {devices.map((d) => {
        const total = +new Date(d.warrantyEnds) - +new Date(d.purchaseDate);
        const used = Math.min(100, Math.max(0, ((Date.now() - +new Date(d.purchaseDate)) / total) * 100));
        const left = daysLeft(d.warrantyEnds);
        return (
          <Card key={d.id}>
            <div className="flex justify-between text-sm"><b>{d.name}</b><span className={left < 60 ? "font-semibold text-warning" : "text-navy/60 dark:text-slate-400"}>{left > 0 ? `${left} days left` : "Expired"} · ends {fmtDate(d.warrantyEnds)}</span></div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-navy/10"><motion.div className={`h-full rounded-full ${left < 60 ? "bg-warning" : "bg-brand"}`} initial={{ width: 0 }} whileInView={{ width: `${used}%` }} viewport={{ once: true }} transition={{ duration: 1 }} /></div>
          </Card>
        );
      })}
    </div>
  );
}
