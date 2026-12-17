"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BellRing, ChevronDown, FileText, QrCode, ScanLine, ShieldCheck, Wrench } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  ["Register", "Add your device, serial number, warranty and receipt."],
  ["Get your DevicePass", "Receive a unique ID and QR code for the device."],
  ["Keep it alive", "Technicians log every repair. You track warranties and reminders."],
];
const features = [
  [QrCode, "QR passport", "Every device gets a scannable ID with its full history."],
  [ShieldCheck, "Warranty tracking", "See days left and get alerts before coverage ends."],
  [Wrench, "Repair timeline", "Each repair and note, in order, always up to date."],
  [BellRing, "Maintenance reminders", "Never miss a service, backup or battery check."],
  [FileText, "Downloadable reports", "Export a device history when you sell or claim warranty."],
  [ScanLine, "Technician workflow", "Scan, update progress and log maintenance in seconds."],
] as const;
const faqs = [
  ["What is a DevicePass ID?", "A unique code and QR that links one device to its registration, warranty and repair history."],
  ["Who can add repair records?", "Verified technicians. Admins review and verify technicians before they can log work."],
  ["Can I export my device history?", "Yes. Every device page has a download report button."],
  ["Is it free to register devices?", "Registration is free in this MVP."],
];

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-navy/10 dark:divide-white/10 rounded-2xl border border-navy/5 dark:border-white/10 bg-white dark:bg-night-card shadow-card">
      {faqs.map(([q, a], i) => (
        <div key={q}>
          <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between p-5 text-left font-semibold">
            {q}<motion.span animate={{ rotate: open === i ? 180 : 0 }}><ChevronDown size={18} /></motion.span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <p className="px-5 pb-5 text-navy/60 dark:text-slate-400">{a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export function Sections() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <Reveal><h2 className="text-3xl font-extrabold tracking-tight">How it works</h2></Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.1}>
              <div className="h-full rounded-2xl border border-navy/5 dark:border-white/10 bg-white dark:bg-night-card p-6 shadow-card">
                <span className="text-4xl font-extrabold text-brand/30">0{i + 1}</span>
                <h3 className="mt-2 font-semibold">{t}</h3><p className="mt-1 text-sm text-navy/60 dark:text-slate-400">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <Reveal><h2 className="text-3xl font-extrabold tracking-tight">Everything in one passport</h2></Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 0.08}>
              <div className="h-full rounded-2xl border border-navy/5 dark:border-white/10 bg-white dark:bg-night-card p-6 shadow-card transition hover:-translate-y-1 hover:shadow-lift motion-reduce:transform-none">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-soft dark:bg-brand/20 text-brand dark:text-brand-light"><Icon size={20} /></span>
                <h3 className="mt-4 font-semibold">{t}</h3><p className="mt-1 text-sm text-navy/60 dark:text-slate-400">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-4 px-5 py-16 md:grid-cols-2">
        <Reveal><div className="h-full rounded-2xl bg-navy p-8 text-white"><h3 className="text-xl font-bold">For customers</h3><p className="mt-2 text-white/70">One place for every device you own: proof of purchase, warranty status, full repair history and reminders.</p></div></Reveal>
        <Reveal delay={0.1}><div className="h-full rounded-2xl bg-brand p-8 text-white"><h3 className="text-xl font-bold">For technicians</h3><p className="mt-2 text-white/80">Look up any device by ID, see what was done before, and log your work so the next repair starts informed.</p></div></Reveal>
      </section>
      <section className="mx-auto max-w-3xl px-5 py-16">
        <Reveal><h2 className="mb-6 text-3xl font-extrabold tracking-tight">FAQ</h2></Reveal>
        <Reveal><Faq /></Reveal>
      </section>
      <footer className="border-t border-navy/5 dark:border-white/10 px-5 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <Logo /><p className="text-sm text-navy/50 dark:text-slate-400">© 2026 DevicePass. Every device has a story.</p>
        </div>
      </footer>
    </>
  );
}
