"use client";

import { motion } from "framer-motion";
import { Camera, Laptop, Printer, Smartphone, Tablet, type LucideIcon } from "lucide-react";
import type { Device } from "@/lib/types";
import { fmtDate } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/StatusBadge";

const icons: Record<string, LucideIcon> = { Laptop, Phone: Smartphone, Tablet, Camera, Printer };

export function DeviceCard({ device }: { device: Device }) {
  const Icon = icons[device.category] ?? Laptop;
  return (
    <motion.article whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="h-full rounded-2xl border border-navy/5 dark:border-white/10 bg-white dark:bg-night-card p-5 shadow-card hover:shadow-lift">
      <div className="flex items-start justify-between">
        {device.image ? <img src={device.image} alt="" className="h-11 w-11 rounded-xl object-cover" /> : <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft dark:bg-brand/20 text-brand dark:text-brand-light"><Icon size={20} /></span>}
        <StatusBadge status={device.status} />
      </div>
      <h3 className="mt-4 font-semibold">{device.name}</h3>
      <p className="text-sm text-navy/60 dark:text-slate-400">{device.brand} · {device.category}</p>
      <div className="mt-4 flex justify-between border-t border-navy/5 dark:border-white/10 pt-3 text-xs text-navy/60 dark:text-slate-400">
        <span className="font-mono">{device.id}</span>
        <span>Warranty {fmtDate(device.warrantyEnds)}</span>
      </div>
    </motion.article>
  );
}
