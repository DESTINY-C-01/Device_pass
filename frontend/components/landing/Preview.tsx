"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AnimatedBars } from "@/components/ui/AnimatedBars";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";

const stats = [["Devices", 12], ["Active warranties", 9], ["Under repair", 2], ["Reminders", 4]] as const;

export function Preview() {
  const reduce = useReducedMotion();
  return (
    <section className="mx-auto max-w-4xl px-5 pb-10">
      <Reveal>
        <motion.div animate={reduce ? undefined : { y: [0, -8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="overflow-hidden rounded-2xl border border-navy/10 dark:border-white/10 bg-white dark:bg-night-card shadow-lift">
          <div className="flex items-center gap-1.5 border-b border-navy/5 dark:border-white/10 bg-surface dark:bg-night px-4 py-3">
            {["bg-red-400", "bg-warning", "bg-success"].map((c) => <span key={c} className={`h-2.5 w-2.5 rounded-full ${c}`} />)}
            <span className="ml-3 text-xs text-navy/40 dark:text-slate-400">devicepass.app/dashboard</span>
          </div>
          <div className="space-y-5 p-5">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map(([l, v]) => <div key={l} className="rounded-xl bg-surface dark:bg-night p-4"><p className="text-xs text-navy/50 dark:text-slate-400">{l}</p><p className="text-3xl font-extrabold"><CountUp value={v} /></p></div>)}
            </div>
            <AnimatedBars values={[40, 62, 48, 80, 66, 92, 74]} labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]} />
          </div>
        </motion.div>
      </Reveal>
    </section>
  );
}
