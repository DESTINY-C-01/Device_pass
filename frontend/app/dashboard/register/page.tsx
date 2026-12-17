"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Card } from "@/components/ui/Card";
import { Field, inputCls, PrimaryButton } from "@/components/ui/Field";
import { ButtonLink } from "@/components/ui/Button";
import { resizeImage } from "@/lib/image";
import { useApp } from "@/lib/store";
import type { RawDevice } from "@/lib/types";

const categories = ["Laptop", "Phone", "Tablet", "Camera", "Printer", "Other"];

export default function RegisterPage() {
  const { addDevice } = useApp();
  const [done, setDone] = useState<RawDevice | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    if (get("warrantyEnds") < get("purchaseDate")) return alert("Warranty end date must be after the purchase date.");
    const created = await addDevice({ name: get("name"), category: get("category"), brand: get("brand"), model: get("model"), serial: get("serial"), purchaseDate: get("purchaseDate"), warrantyEnds: get("warrantyEnds"), image: preview ?? undefined });
    if (created) setDone(created);
  }

  return (
    <div className="mx-auto max-w-2xl">
      <AnimatePresence mode="wait">
        {done ? (
          <motion.div key="ok" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
            <Card className="text-center">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.1 }} className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-success/10 text-success"><CheckCircle2 size={30} /></motion.div>
              <h1 className="mt-4 text-2xl font-extrabold">{done.name} is registered</h1>
              <p className="mt-1 text-sm text-navy/60 dark:text-slate-400">Your DevicePass ID</p>
              <p className="mt-1 font-mono text-lg font-bold text-brand dark:text-brand-light">{done.id}</p>
              <motion.div initial={{ opacity: 0, rotate: -8, scale: 0.7 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} transition={{ delay: 0.3, type: "spring" }} className="mx-auto mt-5 w-fit rounded-2xl border border-navy/10 dark:border-white/10 p-4">
                <QRCodeSVG value={`devicepass:${done.id}`} size={160} fgColor="#15152B" />
              </motion.div>
              <div className="mt-6 flex justify-center gap-3">
                <ButtonLink href={`/dashboard/devices/${done.id}`}>View device</ButtonLink>
                <button onClick={() => { setDone(null); setPreview(null); }} className="rounded-xl border border-navy/10 dark:border-white/10 px-4 py-2.5 text-sm font-semibold active:scale-95">Register another</button>
              </div>
            </Card>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <h1 className="mb-1 text-2xl font-extrabold tracking-tight">Register a device</h1>
            <p className="mb-5 text-sm text-navy/60 dark:text-slate-400">Create a DevicePass to track repairs and warranty. <Link href="/dashboard/devices" className="text-brand dark:text-brand-light">View my devices</Link></p>
            <Card className="grid gap-4 sm:grid-cols-2">
              <Field label="Device name"><input required name="name" className={inputCls} placeholder='MacBook Pro 14"' /></Field>
              <Field label="Category"><select name="category" className={inputCls}>{categories.map((c) => <option key={c}>{c}</option>)}</select></Field>
              <Field label="Brand"><input required name="brand" className={inputCls} /></Field>
              <Field label="Model"><input required name="model" className={inputCls} /></Field>
              <Field label="Serial number" className="sm:col-span-2"><input required name="serial" className={inputCls} /></Field>
              <Field label="Purchase date"><input required type="date" name="purchaseDate" className={inputCls} /></Field>
              <Field label="Warranty expiration"><input required type="date" name="warrantyEnds" className={inputCls} /></Field>
              <Field label="Device image">
                <input type="file" accept="image/*" className={inputCls} onChange={async (e) => { const f = e.target.files?.[0]; setPreview(f ? await resizeImage(f) : null); }} />
              </Field>
              <Field label="Purchase receipt"><input type="file" accept="image/*,application/pdf" className={inputCls} /></Field>
              {preview && <motion.img initial={{ opacity: 0 }} animate={{ opacity: 1 }} src={preview} alt="Device preview" className="h-28 rounded-xl object-cover sm:col-span-2" />}
              <PrimaryButton type="submit" className="sm:col-span-2">Register device</PrimaryButton>
            </Card>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
