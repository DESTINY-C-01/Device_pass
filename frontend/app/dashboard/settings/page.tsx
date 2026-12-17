"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Switch } from "@/components/ui/Switch";
import { useApp } from "@/lib/store";

const prefs = ["Email alerts", "Warranty expiry reminders", "Repair status updates", "Product news"];

export default function SettingsPage() {
  const { notify } = useApp();
  const [on, setOn] = useState<Record<string, boolean>>({ "Email alerts": true, "Warranty expiry reminders": true, "Repair status updates": true, "Product news": false });
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <h1 className="text-2xl font-extrabold tracking-tight">Settings</h1>
      <Card className="divide-y divide-navy/5 dark:divide-white/10 !py-2">
        {prefs.map((p) => <div key={p} className="flex items-center justify-between py-3 text-sm"><span>{p}</span><Switch label={p} checked={on[p]} onChange={(v) => { setOn({ ...on, [p]: v }); notify(`${p} ${v ? "enabled" : "disabled"}`); }} /></div>)}
      </Card>
    </div>
  );
}
