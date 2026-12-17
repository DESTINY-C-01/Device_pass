"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { DeviceStatus, RepairStatus } from "@/lib/types";
import { cn } from "@/lib/motion";
import { repairLabel } from "@/lib/utils";

const device: Record<DeviceStatus, { label: string; cls: string }> = {
  active: { label: "Active", cls: "bg-success/10 text-success" },
  "under-repair": { label: "Under repair", cls: "bg-brand/10 text-brand dark:text-brand-light" },
  "warranty-expiring": { label: "Warranty expiring", cls: "bg-warning/10 text-warning" },
};
const repair: Record<RepairStatus, string> = {
  requested: "bg-warning/10 text-warning",
  "in-progress": "bg-brand/10 text-brand dark:text-brand-light",
  completed: "bg-success/10 text-success",
};

function Pill({ k, label, cls }: { k: string; label: string; cls: string }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span key={k} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} transition={{ duration: 0.18 }}
        className={cn("inline-block rounded-full px-2.5 py-1 text-xs font-semibold", cls)}>{label}</motion.span>
    </AnimatePresence>
  );
}

export const StatusBadge = ({ status }: { status: DeviceStatus }) => <Pill k={status} label={device[status].label} cls={device[status].cls} />;
export const RepairBadge = ({ status }: { status: RepairStatus }) => <Pill k={status} label={repairLabel[status]} cls={repair[status]} />;
