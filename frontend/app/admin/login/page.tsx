"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { Logo } from "@/components/ui/Logo";
import { useAuth } from "@/lib/auth";

const DEMO = process.env.NEXT_PUBLIC_DEMO !== "false";
const field = "w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-brand focus:ring-2 focus:ring-brand/30";

export default function AdminLoginPage() {
  const { session, loaded, adminSignIn } = useAuth();
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (loaded && session?.role === "admin") router.replace("/admin");
  }, [loaded, session, router]);

  async function attempt(email: string, password: string) {
    setBusy(true);
    setError("");
    try {
      await adminSignIn(email, password);
      router.push("/admin");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
      setBusy(false);
    }
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    void attempt(String(f.get("email")), String(f.get("password")));
  }

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-navy p-5 text-white">
      <motion.div aria-hidden className="absolute -top-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-brand/30 blur-3xl" animate={{ scale: [1, 1.12, 1] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="relative w-full max-w-md space-y-5">
        <div className="flex justify-center"><Logo dark /></div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <div className="mb-5 flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand/30 text-brand-light"><ShieldCheck size={18} /></span>
            <div><h1 className="font-bold leading-tight">Administrator sign in</h1><p className="text-xs text-white/50">Restricted area. Authorised staff only.</p></div>
          </div>
          <form onSubmit={submit} className="space-y-4">
            <label className="block text-sm font-medium"><span className="mb-1.5 block text-white/70">Admin email</span><input required type="email" name="email" autoComplete="username" className={field} /></label>
            <label className="block text-sm font-medium"><span className="mb-1.5 block text-white/70">Password</span><input required type="password" name="password" autoComplete="current-password" className={field} /></label>
            {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
            <button type="submit" disabled={busy} className="w-full rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow-lift active:scale-95 disabled:opacity-50">{busy ? "Signing in…" : "Sign in to admin"}</button>
          </form>
          {DEMO && <button disabled={busy} onClick={() => void attempt("admin@devicepass.app", "demo1234")} className="mt-3 w-full rounded-xl border border-white/10 px-4 py-2 text-xs font-semibold text-white/70 transition hover:border-brand/50 active:scale-95 disabled:opacity-50">Use demo admin</button>}
        </div>
        <p className="text-center text-sm text-white/40">Not an admin? <Link href="/login" className="font-semibold text-brand-light">Customer & technician login</Link></p>
      </motion.div>
    </main>
  );
}
