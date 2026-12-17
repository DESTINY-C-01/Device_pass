"use client";

import { Printer } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { PrimaryButton } from "@/components/ui/Field";
import { useApp } from "@/lib/store";
import { daysLeft, fmtDate, repairLabel } from "@/lib/utils";

export default function ReportPage() {
  const { id } = useParams<{ id: string }>();
  const { devices, repairs } = useApp();
  const d = devices.find((x) => x.id === id);
  if (!d) return <p className="py-20 text-center text-navy/60 dark:text-slate-400">Device not found.</p>;
  const history = repairs.filter((r) => r.deviceId === d.id);
  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-5 flex items-center justify-between print:hidden">
        <Link href={`/dashboard/devices/${d.id}`} className="text-sm text-brand dark:text-brand-light">← Back to device</Link>
        <PrimaryButton onClick={() => window.print()}><Printer size={16} /> Print / Save as PDF</PrimaryButton>
      </div>
      <article className="rounded-2xl border border-navy/10 dark:border-white/10 bg-white dark:bg-night-card p-8 print:border-0 print:p-0">
        <header className="flex items-start justify-between border-b border-navy/10 dark:border-white/10 pb-5">
          <div><p className="text-sm font-bold text-brand dark:text-brand-light">DevicePass</p><h1 className="text-2xl font-extrabold">Device history report</h1><p className="text-sm text-navy/60 dark:text-slate-400">Generated {fmtDate(new Date().toISOString())}</p></div>
          <QRCodeSVG value={`devicepass:${d.id}`} size={88} fgColor="#15152B" />
        </header>
        <dl className="mt-5 grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
          {([["DevicePass ID", d.id], ["Device", d.name], ["Brand / model", `${d.brand} ${d.model}`], ["Serial number", d.serial], ["Purchased", fmtDate(d.purchaseDate)], ["Warranty", `${fmtDate(d.warrantyEnds)} (${daysLeft(d.warrantyEnds) > 0 ? `${daysLeft(d.warrantyEnds)} days left` : "expired"})`]] as const).map(([k, v]) => <div key={k}><dt className="text-navy/50 dark:text-slate-400">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
        </dl>
        <h2 className="mb-2 mt-8 font-bold">Repair & maintenance history</h2>
        <table className="w-full text-left text-sm">
          <thead className="border-b border-navy/10 dark:border-white/10 text-navy/50 dark:text-slate-400"><tr><th className="py-2">Date</th><th>Work</th><th>Status</th><th>Notes</th></tr></thead>
          <tbody className="divide-y divide-navy/5 dark:divide-white/10">{history.length === 0 ? <tr><td colSpan={4} className="py-4 text-navy/50 dark:text-slate-400">No repairs recorded.</td></tr> : history.map((r) => <tr key={r.id}><td className="py-2">{fmtDate(r.date)}</td><td>{r.issue}</td><td>{repairLabel[r.status]}</td><td>{r.notes.join("; ")}</td></tr>)}</tbody>
        </table>
      </article>
    </div>
  );
}
