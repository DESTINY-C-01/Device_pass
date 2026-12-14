"use client";

import { motion } from "framer-motion";
import { useId } from "react";
import { cn } from "@/lib/motion";

interface TabsProps { tabs: string[]; value: string; onChange: (t: string) => void }

export function Tabs({ tabs, value, onChange }: TabsProps) {
  const id = useId();
  return (
    <div role="tablist" className="inline-flex rounded-xl bg-navy/5 p-1">
      {tabs.map((t) => (
        <button key={t} role="tab" aria-selected={value === t} onClick={() => onChange(t)}
          className={cn("relative rounded-lg px-4 py-1.5 text-sm font-medium transition-colors", value === t ? "text-brand" : "text-navy/60")}>
          {value === t && <motion.span layoutId={id} className="absolute inset-0 rounded-lg bg-white shadow-card" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
          <span className="relative">{t}</span>
        </button>
      ))}
    </div>
  );
}
