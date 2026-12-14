"use client";

import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";

export function AnimatedBars({ values, labels }: { values: number[]; labels: string[] }) {
  const max = Math.max(...values, 1);
  return (
    <div className="flex items-end gap-2" role="img" aria-label="Bar chart">
      {values.map((v, i) => (
        <div key={labels[i]} className="flex flex-1 flex-col items-center gap-1.5">
          <motion.div className="w-full rounded-t-md bg-gradient-to-t from-brand to-brand-light" initial={{ height: 0 }}
            whileInView={{ height: (v / max) * 130 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.06, ease: EASE }} />
          <span className="text-[10px] opacity-60">{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}
