"use client";

import { motion } from "framer-motion";
import { Camera, ScanLine } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Field, GhostButton, inputCls, PrimaryButton } from "@/components/ui/Field";
import { Modal } from "@/components/ui/Modal";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Timeline } from "@/components/ui/Timeline";
import { useApp } from "@/lib/store";
import { fmtDate, repairLabel } from "@/lib/utils";

interface Detector { detect: (v: HTMLVideoElement) => Promise<{ rawValue: string }[]> }
type DetectorCtor = new (o: { formats: string[] }) => Detector;

export default function ScannerPage() {
  const { devices, repairs, logMaintenance } = useApp();
  const [code, setCode] = useState("");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [scanning, setScanning] = useState(false);
  const [camErr, setCamErr] = useState("");
  const video = useRef<HTMLVideoElement>(null);
  const device = devices.find((d) => d.id === query);
  const history = repairs.filter((r) => r.deviceId === query);

  const lookup = (raw: string) => {
    const id = raw.trim().toUpperCase().replace("DEVICEPASS:", "");
    setCode(id);
    setQuery(id);
  };

  useEffect(() => {
    if (!scanning) return;
    let stream: MediaStream | null = null;
    let raf = 0;
    let stop = false;
    const Ctor = (window as unknown as { BarcodeDetector?: DetectorCtor }).BarcodeDetector;
    if (!Ctor || !navigator.mediaDevices) { setCamErr("Camera scanning isn't supported in this browser. Paste the ID instead."); setScanning(false); return; }
    const detector = new Ctor({ formats: ["qr_code"] });
    navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } }).then((s) => {
      if (stop) { s.getTracks().forEach((t) => t.stop()); return; }
      stream = s;
      const v = video.current;
      if (!v) return;
      v.srcObject = s;
      void v.play();
      const tick = async () => {
        if (stop) return;
        try { const r = await detector.detect(v); if (r[0]) { lookup(r[0].rawValue); setScanning(false); return; } } catch { /* frame not ready */ }
        raf = requestAnimationFrame(tick);
      };
      void tick();
    }).catch(() => { setCamErr("Camera permission was denied."); setScanning(false); });
    return () => { stop = true; cancelAnimationFrame(raf); stream?.getTracks().forEach((t) => t.stop()); };
  }, [scanning]);

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <h1 className="text-2xl font-extrabold tracking-tight">QR scanner</h1>
      <Card>
        {scanning && (
          <div className="relative mb-4 overflow-hidden rounded-xl bg-navy">
            <video ref={video} muted playsInline className="aspect-video w-full object-cover" />
            <motion.span className="absolute inset-x-6 h-0.5 rounded bg-success shadow-[0_0_12px_#16A36A]" initial={{ top: "10%" }} animate={{ top: ["10%", "90%", "10%"] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }} />
          </div>
        )}
        <form onSubmit={(e) => { e.preventDefault(); lookup(code); }} className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <Field label="Scan result or DevicePass ID" className="flex-1"><input value={code} onChange={(e) => setCode(e.target.value)} className={inputCls} placeholder="DP-7F3A-2291" /></Field>
          <PrimaryButton type="submit"><ScanLine size={16} /> Look up</PrimaryButton>
          <GhostButton type="button" onClick={() => { setCamErr(""); setScanning(!scanning); }}><Camera size={16} /> {scanning ? "Stop" : "Scan with camera"}</GhostButton>
        </form>
        {camErr && <p role="alert" className="mt-2 text-sm text-red-600">{camErr}</p>}
      </Card>
      {query && !device && <p className="text-sm text-navy/60 dark:text-slate-400">No device found for “{query}”.</p>}
      {device && (
        <Card>
          <div className="flex items-start justify-between"><div><h2 className="font-semibold">{device.name}</h2><p className="text-sm text-navy/60 dark:text-slate-400">{device.brand} {device.model} · S/N {device.serial}</p><p className="text-sm text-navy/60 dark:text-slate-400">Warranty ends {fmtDate(device.warrantyEnds)}</p></div><StatusBadge status={device.status} /></div>
          <div className="my-5"><Timeline events={history.map((r) => ({ id: r.id, title: r.issue, detail: repairLabel[r.status], date: r.date, done: r.status === "completed" }))} /></div>
          <PrimaryButton onClick={() => setOpen(true)}>Log maintenance</PrimaryButton>
        </Card>
      )}
      <Modal open={open} onClose={() => setOpen(false)} title="Log maintenance">
        <form onSubmit={(e) => { e.preventDefault(); logMaintenance(query, text.trim()); setText(""); setOpen(false); }} className="space-y-4">
          <Field label="Work performed"><textarea required rows={3} value={text} onChange={(e) => setText(e.target.value)} className={inputCls} /></Field>
          <PrimaryButton type="submit" className="w-full">Save record</PrimaryButton>
        </form>
      </Modal>
    </div>
  );
}
