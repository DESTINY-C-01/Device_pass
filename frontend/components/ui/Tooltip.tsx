"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type ReactNode } from "react";

export function Tooltip({ label, children }: { label: string; children: ReactNode }) {
  const [show, setShow] = useState(false);
  return (
    <span className="relative inline-flex" onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)} onFocus={() => setShow(true)} onBlur={() => setShow(false)}>
      {children}
      <AnimatePresence>
        {show && (
          <span className="pointer-events-none absolute left-1/2 top-full z-50 -translate-x-1/2">
            <motion.span role="tooltip" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 4 }} transition={{ duration: 0.15 }}
              className="mt-2 block whitespace-nowrap rounded-lg bg-navy px-2 py-1 text-xs text-white shadow-lift ring-1 ring-white/10">{label}</motion.span>
          </span>
        )}
      </AnimatePresence>
    </span>
  );
}
