"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Laptop, ShieldCheck, Smartphone, Tablet } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { fadeUp, stagger } from "@/lib/motion";

const floaters = [
  { Icon: Smartphone, cls: "left-[8%] top-[58%]", delay: 0 },
  { Icon: Laptop, cls: "left-1/2 top-[48%] -translate-x-1/2", delay: 0.6 },
  { Icon: Tablet, cls: "right-[8%] top-[58%]", delay: 1.2 },
];

export function Hero() {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden px-5 pb-20 pt-20 text-center">
      <motion.div
        aria-hidden
        className="absolute -top-24 left-1/2 -z-10 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-brand/20 blur-3xl"
        animate={reduce ? undefined : { scale: [1, 1.12, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div variants={stagger} initial="hidden" animate="show" className="mx-auto max-w-3xl">
        <motion.span variants={fadeUp} className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft dark:bg-brand/20 px-3 py-1 text-xs font-semibold text-brand dark:text-brand-light">
          <ShieldCheck size={14} /> Digital device passport
        </motion.span>
        <motion.h1 variants={fadeUp} className="mt-5 text-4xl font-extrabold tracking-tight sm:text-6xl">
          Every Device Has a Story. <span className="text-brand dark:text-brand-light">Keep Its History Alive.</span>
        </motion.h1>
        <motion.p variants={fadeUp} className="mx-auto mt-5 max-w-xl text-lg text-navy/60 dark:text-slate-400">
          Register your devices, track repairs, monitor warranties and keep every maintenance record in one secure digital passport.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-8 flex justify-center gap-3">
          <ButtonLink href="/login">Register a device</ButtonLink>
          <ButtonLink href="/login" variant="ghost">View demo</ButtonLink>
        </motion.div>
      </motion.div>
      <div className="relative mx-auto mt-14 h-40 max-w-3xl" aria-hidden>
        {floaters.map(({ Icon, cls, delay }) => (
          <motion.span
            key={cls}
            className={`absolute grid h-20 w-20 place-items-center rounded-2xl border border-navy/5 dark:border-white/10 bg-white dark:bg-night-card text-brand dark:text-brand-light shadow-lift ${cls}`}
            animate={reduce ? undefined : { y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
          >
            <Icon size={32} />
          </motion.span>
        ))}
      </div>
    </section>
  );
}
