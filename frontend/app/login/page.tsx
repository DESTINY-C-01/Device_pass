"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Card } from "@/components/ui/Card";
import { Field, inputCls, PrimaryButton } from "@/components/ui/Field";
import { Logo } from "@/components/ui/Logo";
import { Tabs } from "@/components/ui/Tabs";
import { home, useAuth, type Session } from "@/lib/auth";
import { cn } from "@/lib/motion";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const DEMO = process.env.NEXT_PUBLIC_DEMO !== "false";
const demo = [["Customer", "ada@example.com"], ["Technician", "chidi@example.com"]] as const;

export default function LoginPage() {
  const { signIn, signUp } = useAuth();
  const router = useRouter();
  const [mode, setMode] = useState("Log in");
  const [role, setRole] = useState<"customer" | "technician">("customer");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function attempt(fn: () => Promise<Session>) {
    setBusy(true);
    setError("");
    try {
      const s = await fn();
      router.push(home[s.role]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
      setBusy(false);
    }
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email"));
    const password = String(f.get("password"));
    void attempt(() => (mode === "Sign up" ? signUp({ name: String(f.get("name")), email, password, role }) : signIn(email, password)));
  }

  return (
     <main className="relative grid min-h-screen place-items-center bg-surface dark:bg-night p-5">
      <div className="absolute right-4 top-4"><ThemeToggle /></div>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md space-y-5">
        <div className="flex justify-center"><Logo /></div>
        <Card>
          <div className="mb-5 flex justify-center"><Tabs tabs={["Log in", "Sign up"]} value={mode} onChange={(m) => { setMode(m); setError(""); }} /></div>
          <form onSubmit={submit} className="space-y-4">
            {mode === "Sign up" && <Field label="Full name"><input required name="name" autoComplete="name" className={inputCls} /></Field>}
            <Field label="Email"><input required type="email" name="email" autoComplete="email" className={inputCls} /></Field>
            <Field label="Password"><input required type="password" name="password" minLength={mode === "Sign up" ? 8 : 1} autoComplete={mode === "Sign up" ? "new-password" : "current-password"} className={inputCls} /></Field>
            {mode === "Sign up" && (
              <div>
                <span className="mb-1.5 block text-sm font-medium text-navy/70 dark:text-slate-300">I am a</span>
                <div className="grid grid-cols-2 gap-2">{(["customer", "technician"] as const).map((r) => <button type="button" key={r} onClick={() => setRole(r)} className={cn("rounded-xl border px-2 py-2 text-sm font-medium capitalize transition active:scale-95", role === r ? "border-brand bg-brand-soft dark:bg-brand/20 text-brand dark:text-brand-light" : "border-navy/10 dark:border-white/10")}>{r}</button>)}</div>
                {role === "technician" && <p className="mt-2 text-xs text-navy/50 dark:text-slate-400">Technician accounts must be verified by an admin before they can update repairs.</p>}
              </div>
            )}
            {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
            <PrimaryButton type="submit" disabled={busy} className="w-full">{busy ? "Please wait…" : mode}</PrimaryButton>
          </form>
        </Card>
        {DEMO && (
          <Card>
            <p className="mb-3 text-center text-xs font-semibold uppercase tracking-wide text-navy/40 dark:text-slate-400">Demo access</p>
            <div className="grid grid-cols-2 gap-2">{demo.map(([label, email]) => <button key={email} disabled={busy} onClick={() => void attempt(() => signIn(email, "demo1234"))} className="rounded-xl border border-navy/10 dark:border-white/10 px-2 py-2 text-xs font-semibold transition hover:border-brand/40 active:scale-95 disabled:opacity-50">{label}</button>)}</div>
          </Card>
        )}
      <p className="text-center text-sm text-navy/50 dark:text-slate-400">Administrator? <Link href="/admin/login" className="font-semibold text-brand dark:text-brand-light">Admin sign in</Link></p>
      </motion.div>
    </main>
  );
}
