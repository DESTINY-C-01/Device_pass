"use client";

import { FileText, Trash2, Wrench } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Field, GhostButton, inputCls, PrimaryButton } from "@/components/ui/Field";
import { Modal } from "@/components/ui/Modal";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Tabs } from "@/components/ui/Tabs";
import { Timeline } from "@/components/ui/Timeline";
import { useApp } from "@/lib/store";
import type { TimelineEvent } from "@/lib/types";
import { daysLeft, fmtDate, repairLabel } from "@/lib/utils";

export default function DeviceDetail() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { devices, repairs, requestRepair, removeDevice } = useApp();
  const [tab, setTab] = useState("Overview");
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [issue, setIssue] = useState("");
  const device = devices.find((d) => d.id === id);

  if (!device) return <div className="mx-auto max-w-lg py-20 text-center"><h1 className="text-xl font-bold">Device not found</h1><Link href="/dashboard/devices" className="mt-3 inline-block text-brand dark:text-brand-light">Back to my devices</Link></div>;

  const history = repairs.filter((r) => r.deviceId === device.id);
  const events: TimelineEvent[] = [
    ...history.map((r) => ({ id: r.id, title: r.issue, detail: `${repairLabel[r.status]}${r.notes.length ? ` · ${r.notes.join("; ")}` : ""}`, date: r.date, done: r.status === "completed" })),
    { id: "reg", title: "Device registered", detail: `${device.brand} ${device.model}`, date: device.purchaseDate, done: true },
  ].sort((a, b) => +new Date(b.date) - +new Date(a.date));
  const left = daysLeft(device.warrantyEnds);
  const rows: [string, string][] = [["Brand / model", `${device.brand} ${device.model}`], ["Category", device.category], ["Serial number", device.serial], ["Purchased", fmtDate(device.purchaseDate)], ["Warranty ends", `${fmtDate(device.warrantyEnds)} (${left > 0 ? `${left} days left` : "expired"})`]];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div><Link href="/dashboard/devices" className="text-sm text-brand dark:text-brand-light">← My devices</Link><h1 className="mt-1 text-2xl font-extrabold tracking-tight">{device.name}</h1><div className="mt-2 flex items-center gap-2"><StatusBadge status={device.status} /><span className="font-mono text-xs text-navy/50 dark:text-slate-400">{device.id}</span></div></div>
        <div className="flex flex-wrap gap-2">
          <ButtonLink href={`/dashboard/devices/${device.id}/report`} variant="ghost"><FileText size={16} /> Report</ButtonLink>
          <PrimaryButton onClick={() => setOpen(true)}><Wrench size={16} /> Request repair</PrimaryButton>
          <GhostButton aria-label="Delete device" onClick={() => setConfirm(true)}><Trash2 size={16} /></GhostButton>
        </div>
      </header>
      <Tabs tabs={["Overview", "History"]} value={tab} onChange={setTab} />
      {tab === "Overview" ? (
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="md:col-span-2">
            {device.image && <img src={device.image} alt={device.name} className="mb-4 h-40 w-full rounded-xl object-cover" />}
            <dl className="divide-y divide-navy/5 dark:divide-white/10">{rows.map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-2.5 text-sm"><dt className="text-navy/60 dark:text-slate-400">{k}</dt><dd className="text-right font-medium">{v}</dd></div>)}</dl>
          </Card>
          <Card className="grid place-items-center text-center"><QRCodeSVG value={`devicepass:${device.id}`} size={140} fgColor="#15152B" /><p className="mt-3 text-xs text-navy/50 dark:text-slate-400">Scan to open this passport</p></Card>
        </div>
      ) : (
        <Card><Timeline events={events} /></Card>
      )}
      <Modal open={open} onClose={() => setOpen(false)} title="Request a repair">
        <form onSubmit={(e) => { e.preventDefault(); requestRepair(device.id, issue.trim()); setIssue(""); setOpen(false); }} className="space-y-4">
          <Field label="What's wrong?"><textarea required value={issue} onChange={(e) => setIssue(e.target.value)} className={inputCls} rows={3} /></Field>
          <PrimaryButton type="submit" className="w-full">Submit request</PrimaryButton>
        </form>
      </Modal>
      <Modal open={confirm} onClose={() => setConfirm(false)} title="Delete this device?">
        <p className="mb-4 text-sm text-navy/70 dark:text-slate-300">This removes {device.name} and its repair history from your account.</p>
        <div className="flex gap-2"><GhostButton className="flex-1" onClick={() => setConfirm(false)}>Cancel</GhostButton><PrimaryButton className="flex-1 !bg-red-600" onClick={() => { router.push("/dashboard/devices"); removeDevice(device.id); }}>Delete</PrimaryButton></div>
      </Modal>
    </div>
  );
}
