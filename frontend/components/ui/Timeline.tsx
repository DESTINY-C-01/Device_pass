"use client";

import { motion } from "framer-motion";
import { fmtDate } from "@/lib/utils";
import type { TimelineEvent } from "@/lib/types";

export function Timeline({ events }: { events: TimelineEvent[] }) {
  return (
    <ol className="relative ml-2 border-l-2 border-brand/20 pl-6">
      {events.map((e, i) => (
        <motion.li key={e.id} className="relative pb-6 last:pb-0" initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.45 }}>
          <span className={`absolute -left-[33px] top-1 h-3 w-3 rounded-full ring-4 ring-white dark:ring-night-card ${e.done ? "bg-success" : "bg-brand"}`} />
          <p className="text-sm font-semibold">{e.title}</p>
          <p className="text-sm text-navy/60 dark:text-slate-400">{e.detail}</p>
          <p className="mt-0.5 text-xs text-navy/40 dark:text-slate-400">{fmtDate(e.date)}</p>
        </motion.li>
      ))}
    </ol>
  );
}
