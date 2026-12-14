"use client";

import { Card } from "@/components/ui/Card";
import { Switch } from "@/components/ui/Switch";
import { useAuth } from "@/lib/auth";
import { useApp } from "@/lib/store";

export default function VerificationPage() {
  const { techs, users, verifyTech, toggleUser } = useApp();
  const { session } = useAuth();
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <h1 className="text-2xl font-extrabold tracking-tight">Verification & users</h1>
      <Card dark>
        <h2 className="mb-3 font-semibold">Technician verification</h2>
        {techs.length === 0 && <p className="text-sm text-white/50">No technicians have signed up yet.</p>}
        <ul className="divide-y divide-white/10">{techs.map((t) => (
          <li key={t.id} className="flex items-center justify-between py-3 text-sm"><span><b>{t.name}</b> <span className="text-white/50">· {t.speciality}</span></span>
            {t.verified ? <span className="rounded-full bg-success/20 px-2.5 py-1 text-xs font-semibold text-success">Verified</span> : <button onClick={() => void verifyTech(t.id)} className="rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold active:scale-95">Verify</button>}</li>
        ))}</ul>
      </Card>
      <Card dark>
        <h2 className="mb-3 font-semibold">User management</h2>
        <ul className="divide-y divide-white/10">{users.map((u) => (
          <li key={u.id} className="flex items-center justify-between gap-3 py-3 text-sm"><span className="min-w-0 truncate"><b>{u.name}</b> <span className="text-white/50">· {u.email} · {u.role}</span></span>
            {u.id === session?.id ? <span className="text-xs text-white/40">You</span> : <Switch label={`${u.name} active`} checked={u.active} onChange={(v) => void toggleUser(u.id, v)} />}</li>
        ))}</ul>
      </Card>
    </div>
  );
}
