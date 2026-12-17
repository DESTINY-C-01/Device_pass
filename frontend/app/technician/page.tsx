"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Field, GhostButton, inputCls, PrimaryButton } from "@/components/ui/Field";
import { Modal } from "@/components/ui/Modal";
import { RepairBadge } from "@/components/ui/StatusBadge";
import { Tabs } from "@/components/ui/Tabs";
import { useApp } from "@/lib/store";
import type { RepairStatus } from "@/lib/types";
import { fmtDate } from "@/lib/utils";

const tabs: Record<string, RepairStatus> = { Requests: "requested", Assigned: "in-progress", Completed: "completed" };
const cta: Record<RepairStatus, string> = { requested: "Accept & start", "in-progress": "Mark completed", completed: "" };

export default function TechnicianPage() {
  const { repairs, advanceRepair, addNote } = useApp();
  const [tab, setTab] = useState("Requests");
  const [noteFor, setNoteFor] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const list = repairs.filter((r) => r.status === tabs[tab]);
  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <h1 className="text-2xl font-extrabold tracking-tight">Repairs</h1>
      <Tabs tabs={Object.keys(tabs)} value={tab} onChange={setTab} />
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {list.length === 0 && <motion.p key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-navy/60 dark:text-slate-400">Nothing here.</motion.p>}
          {list.map((r) => (
            <motion.div key={r.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}>
              <Card>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div><p className="font-semibold">{r.deviceName} <span className="font-normal text-navy/50 dark:text-slate-400">· {r.id}</span></p><p className="text-sm text-navy/60 dark:text-slate-400">{r.customer} · {fmtDate(r.date)}</p><p className="mt-1 text-sm">{r.issue}</p></div>
                  <RepairBadge status={r.status} />
                </div>
                {r.notes.length > 0 && <ul className="mt-3 list-disc pl-5 text-sm text-navy/70 dark:text-slate-300">{r.notes.map((n, i) => <li key={i}>{n}</li>)}</ul>}
                <div className="mt-4 flex gap-2">
                  {r.status !== "completed" && <PrimaryButton onClick={() => advanceRepair(r.id)}>{cta[r.status]}</PrimaryButton>}
                  <GhostButton onClick={() => setNoteFor(r.id)}>Add note</GhostButton>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <Modal open={!!noteFor} onClose={() => setNoteFor(null)} title="Add maintenance note">
        <form onSubmit={(e) => { e.preventDefault(); if (noteFor) addNote(noteFor, note.trim()); setNote(""); setNoteFor(null); }} className="space-y-4">
          <Field label="Note"><textarea required rows={3} value={note} onChange={(e) => setNote(e.target.value)} className={inputCls} placeholder="e.g. Replaced battery, tested OK" /></Field>
          <PrimaryButton type="submit" className="w-full">Save note</PrimaryButton>
        </form>
      </Modal>
    </div>
  );
}
