"use client";

import { Card } from "@/components/ui/Card";
import { useApp } from "@/lib/store";

export default function CustomersPage() {
  const { repairs } = useApp();
  const byCustomer = repairs.reduce<Record<string, typeof repairs>>((acc, r) => ({ ...acc, [r.customer]: [...(acc[r.customer] ?? []), r] }), {});
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-2xl font-extrabold tracking-tight">Customers</h1>
      {Object.entries(byCustomer).map(([name, list]) => (
        <Card key={name}><div className="flex justify-between"><b>{name}</b><span className="text-sm text-navy/50 dark:text-slate-400">{list.length} repair{list.length > 1 ? "s" : ""}</span></div><ul className="mt-2 text-sm text-navy/70 dark:text-slate-300">{list.map((r) => <li key={r.id}>{r.deviceName} — {r.issue}</li>)}</ul></Card>
      ))}
    </div>
  );
}
