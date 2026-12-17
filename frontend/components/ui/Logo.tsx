"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

const TAGLINES = ["Every device has a story", "Register · Track · Repair", "Your digital passport"];

export function Logo({ dark = false }: { dark?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="DevicePass home">
      <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-brand text-sm font-extrabold text-white">
        <motion.span
          aria-hidden
          className="absolute inset-1 rounded-lg border border-dashed border-white/50"
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />
        DP
      </span>
      <span className="leading-none">
        <span className={`block text-xl font-extrabold tracking-tight ${dark ? "text-white" : ""}`}>
          Device<span className="text-brand dark:text-brand-light">Pass</span>
        </span>
        <span className={`mt-1 block h-[11px] overflow-hidden text-[9px] font-semibold uppercase tracking-[0.14em] ${dark ? "text-white/50" : "text-navy/50 dark:text-slate-400"}`}>
          <motion.span
            className="block"
            animate={reduce ? undefined : { y: [0, 0, -11, -11, -22, -22, -33] }}
            transition={{ duration: 9, repeat: Infinity, times: [0, 0.28, 0.33, 0.61, 0.66, 0.94, 1], ease: "easeInOut" }}
          >
            {[...TAGLINES, TAGLINES[0]].map((t, i) => (
              <span key={i} className="block h-[11px] whitespace-nowrap leading-[11px]">{t}</span>
            ))}
          </motion.span>
        </span>
      </span>
    </Link>
  );
}
