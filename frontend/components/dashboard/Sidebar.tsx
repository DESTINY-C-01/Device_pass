"use client";

import { AnimatePresence, motion } from "framer-motion";
import { LogOut, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/motion";
import { adminNav, customerNav, techNav, type NavItem } from "@/lib/nav";

const ROOTS = ["/dashboard", "/technician", "/admin"];

function Nav({ items, dark, onNavigate }: { items: NavItem[]; dark: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const { session, signOut } = useAuth();
  return (
    <>
      <nav className="mt-6 space-y-1">
        {items.map(({ label, href, icon: Icon }) => {
          const active = ROOTS.includes(href) ? pathname === href : pathname.startsWith(href);
          return (
            <Link key={href} href={href} onClick={onNavigate}
              className={cn("relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors", active ? (dark ? "text-white" : "text-brand dark:text-brand-light") : dark ? "text-white/60 hover:text-white" : "text-navy/60 dark:text-slate-400 hover:text-brand")}>
              {active && <motion.span layoutId={`nav-${dark}`} className={cn("absolute inset-0 rounded-xl", dark ? "bg-brand/30" : "bg-brand-soft dark:bg-brand/20")} transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <Icon size={18} className="relative" /><span className="relative">{label}</span>
            </Link>
          );
        })}
      </nav>
      <div className={cn("mt-8 border-t pt-4 text-sm", dark ? "border-white/10" : "border-navy/5 dark:border-white/10")}>
        <p className="truncate font-semibold">{session?.name}</p>
        <p className={cn("truncate text-xs", dark ? "text-white/50" : "text-navy/50 dark:text-slate-400")}>{session?.email}</p>
        <button onClick={() => { const to = session?.role === "admin" ? "/admin/login" : "/login"; void signOut(); router.push(to); }} className="mt-3 flex items-center gap-2 text-xs font-semibold text-brand dark:text-brand-light active:scale-95"><LogOut size={14} /> Sign out</button>
      </div>
    </>
  );
}

const navs = { customer: customerNav, technician: techNav, admin: adminNav } as const;

export function Sidebar({ nav }: { nav: keyof typeof navs }) {
  const items = navs[nav];
  const dark = nav === "admin";
  const [open, setOpen] = useState(false);
  const surface = dark ? "bg-navy border-white/10 text-white" : "bg-white dark:bg-night-card border-navy/5 dark:border-white/10";
  return (
    <>
      <aside className={cn("sticky top-0 hidden h-screen w-64 shrink-0 overflow-y-auto border-r p-5 lg:block print:hidden", surface)}>
        <Logo dark={dark} />
        <Nav items={items} dark={dark} />
      </aside>
      <div className={cn("flex items-center justify-between border-b px-4 py-3 lg:hidden print:hidden", surface)}>
        <Logo dark={dark} />
        <button aria-label="Open menu" onClick={() => setOpen(true)} className="rounded-lg p-2 active:scale-90"><Menu /></button>
      </div>
      <AnimatePresence>
        {open && (
          <>
            <motion.div className="fixed inset-0 z-40 bg-navy/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.aside className={cn("fixed inset-y-0 left-0 z-50 w-72 overflow-y-auto border-r p-5", surface)} initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "spring", stiffness: 320, damping: 34 }}>
              <div className="flex items-center justify-between"><Logo dark={dark} /><button aria-label="Close menu" onClick={() => setOpen(false)}><X /></button></div>
              <Nav items={items} dark={dark} onNavigate={() => setOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
