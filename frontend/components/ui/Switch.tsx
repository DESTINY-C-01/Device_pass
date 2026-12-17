"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/motion";

export function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)}
      className={cn("flex h-6 w-11 items-center rounded-full p-0.5 transition-colors", checked ? "justify-end bg-brand" : "justify-start bg-navy/20 dark:bg-white/20")}>
      <motion.span layout transition={{ type: "spring", stiffness: 500, damping: 32 }} className="h-5 w-5 rounded-full bg-white dark:bg-night-card shadow" />
    </button>
  );
}
