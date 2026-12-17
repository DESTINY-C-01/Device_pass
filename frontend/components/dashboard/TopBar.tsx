"use client";

import { Bell, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { Dropdown } from "@/components/ui/Dropdown";
import { Tooltip } from "@/components/ui/Tooltip";
import { useAuth } from "@/lib/auth";
import { useApp } from "@/lib/store";
import { daysLeft } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function TopBar() {
  const { session, signOut } = useAuth();
  const { devices, repairs, techs } = useApp();
  const router = useRouter();
  if (!session) return null;
  const dark = session.role === "admin";

  const items =
    session.role === "customer"
      ? [
          ...devices.filter((d) => daysLeft(d.warrantyEnds) > 0 && daysLeft(d.warrantyEnds) < 60).map((d) => `${d.name} warranty ends in ${daysLeft(d.warrantyEnds)} days`),
          ...repairs.filter((r) => devices.some((d) => d.id === r.deviceId) && r.status !== "completed").map((r) => `${r.deviceName}: ${r.issue}`),
        ]
      : session.role === "technician"
        ? repairs.filter((r) => r.status === "requested").map((r) => `New request: ${r.deviceName} (${r.customer})`)
        : techs.filter((t) => !t.verified).map((t) => `${t.name} is waiting for verification`);

  const btn = `relative grid h-10 w-10 place-items-center rounded-full border transition active:scale-95 ${dark ? "border-white/10 hover:bg-white/10" : "border-navy/10 dark:border-white/10 bg-white dark:bg-night-card hover:border-brand/40"}`;
  return (
    <div className="mb-6 flex items-center justify-end gap-2 print:hidden">
      {!dark && <ThemeToggle />}
      <Tooltip label="Notifications">
        <Dropdown label="Notifications" buttonClass={btn} button={<><Bell size={18} />{items.length > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[10px] font-bold text-white">{items.length}</span>}</>}>
          <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-navy/40 dark:text-slate-400">Notifications</p>
          {items.length === 0 ? <p className="px-3 py-4 text-sm text-navy/60 dark:text-slate-400">You're all caught up.</p> : items.slice(0, 6).map((t, i) => <p key={i} className="rounded-lg px-3 py-2 text-sm hover:bg-brand-soft/60 dark:hover:bg-brand/20">{t}</p>)}
        </Dropdown>
      </Tooltip>
      <Dropdown label="Account menu" buttonClass={`${btn} font-bold text-brand dark:text-brand-light`} button={session.name.charAt(0).toUpperCase()}>
        <div className="px-3 py-2"><p className="truncate font-semibold">{session.name}</p><p className="truncate text-xs text-navy/50 dark:text-slate-400">{session.email} · {session.role}</p></div>
        <button onClick={() => { const to = session?.role === "admin" ? "/admin/login" : "/login"; void signOut(); router.push(to); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-navy/70 dark:text-slate-300 hover:bg-brand-soft/60 dark:hover:bg-brand/20"><LogOut size={16} /> Sign out</button>
      </Dropdown>
    </div>
  );
}
