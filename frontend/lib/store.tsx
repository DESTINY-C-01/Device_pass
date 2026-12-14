"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { Toaster } from "@/components/ui/Toaster";
import { api } from "./api";
import { useAuth } from "./auth";
import type { Device, RawDevice, Reminder, Repair, Technician, UserRow } from "./types";
import { daysLeft, repairLabel } from "./utils";

interface Data { me: UserRow | null; devices: RawDevice[]; repairs: Repair[]; reminders: Reminder[]; users: UserRow[] }
export type NewDevice = Omit<RawDevice, "id">;
export interface ToastMsg { id: number; msg: string }

interface Ctx {
  ready: boolean;
  me: UserRow | null;
  devices: Device[];
  repairs: Repair[];
  techs: Technician[];
  reminders: Reminder[];
  users: UserRow[];
  toasts: ToastMsg[];
  notify: (msg: string) => void;
  addDevice: (d: NewDevice) => Promise<RawDevice | null>;
  requestRepair: (deviceId: string, issue: string) => Promise<void>;
  advanceRepair: (id: string) => Promise<void>;
  addNote: (id: string, note: string) => Promise<void>;
  logMaintenance: (deviceId: string, text: string) => Promise<void>;
  removeDevice: (id: string) => Promise<void>;
  verifyTech: (id: string) => Promise<void>;
  toggleUser: (id: string, active: boolean) => Promise<void>;
  toggleReminder: (id: string) => Promise<void>;
}

const empty: Data = { me: null, devices: [], repairs: [], reminders: [], users: [] };
const AppContext = createContext<Ctx | null>(null);

export function useApp(): Ctx {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}

const post = (url: string, body: unknown) => ({ url, init: { method: "POST", body } });
const patch = (url: string, body?: unknown) => ({ url, init: { method: "PATCH", body: body ?? {} } });

/** Client cache of the signed-in user's data. Every mutation goes through the API; the response updates local state. */
export function AppProvider({ children }: { children: ReactNode }) {
  const { session, loaded } = useAuth();
  const [data, setData] = useState<Data>(empty);
  const [ready, setReady] = useState(false);
  const [toasts, setToasts] = useState<ToastMsg[]>([]);

  const notify = (msg: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, msg }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  };

  useEffect(() => {
    if (!loaded) return;
    if (!session) { setData(empty); setReady(true); return; }
    let cancelled = false;
    setReady(false);
    api<Data>("/api/bootstrap")
      .then((d) => !cancelled && setData(d))
      .catch((e: Error) => !cancelled && notify(e.message))
      .finally(() => !cancelled && setReady(true));
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded, session?.id]);

  async function run<T>(req: { url: string; init: { method: string; body?: unknown } }, onOk: (r: T) => void, msg?: (r: T) => string): Promise<boolean> {
    try {
      const r = await api<T>(req.url, req.init);
      onOk(r);
      if (msg) notify(msg(r));
      return true;
    } catch (e) {
      notify(e instanceof Error ? e.message : "Something went wrong");
      return false;
    }
  }
  const upsertRepair = (repair: Repair) => setData((d) => ({ ...d, repairs: d.repairs.some((r) => r.id === repair.id) ? d.repairs.map((r) => (r.id === repair.id ? repair : r)) : [repair, ...d.repairs] }));
  const upsertUser = (user: UserRow) => setData((d) => ({ ...d, users: d.users.map((u) => (u.id === user.id ? user : u)) }));

  const devices = useMemo<Device[]>(
    () =>
      data.devices.map((d) => {
        const open = data.repairs.some((r) => r.deviceId === d.id && r.status !== "completed");
        const status = open ? "under-repair" : daysLeft(d.warrantyEnds) < 60 ? "warranty-expiring" : "active";
        return { ...d, status };
      }),
    [data.devices, data.repairs],
  );
  const techs = useMemo<Technician[]>(
    () => data.users.filter((u) => u.role === "technician").map((u) => ({ id: u.id, name: u.name, speciality: u.speciality ?? "General repairs", verified: !!u.verified })),
    [data.users],
  );

  const value: Ctx = {
    ready, me: data.me, devices, repairs: data.repairs, techs, reminders: data.reminders, users: data.users, toasts, notify,
    addDevice: async (n) => {
      let created: RawDevice | null = null;
      await run<{ device: RawDevice; reminder: Reminder }>(post("/api/devices", n), (r) => {
        created = r.device;
        setData((d) => ({ ...d, devices: [r.device, ...d.devices], reminders: [...d.reminders, r.reminder] }));
      }, () => "Device registered");
      return created;
    },
    requestRepair: async (deviceId, issue) => { await run<{ repair: Repair }>(post("/api/repairs", { deviceId, issue }), (r) => upsertRepair(r.repair), () => "Repair requested"); },
    advanceRepair: async (id) => { await run<{ repair: Repair }>(patch(`/api/repairs/${id}`, { action: "advance" }), (r) => upsertRepair(r.repair), (r) => `${r.repair.deviceName} → ${repairLabel[r.repair.status]}`); },
    addNote: async (id, text) => { await run<{ repair: Repair }>(patch(`/api/repairs/${id}`, { action: "note", text }), (r) => upsertRepair(r.repair), () => "Note added"); },
    logMaintenance: async (deviceId, text) => { await run<{ repair: Repair }>(post("/api/maintenance", { deviceId, text }), (r) => upsertRepair(r.repair), () => "Maintenance logged"); },
    removeDevice: async (id) => {
      await run<{ ok: true }>({ url: `/api/devices/${id}`, init: { method: "DELETE" } }, () => setData((d) => ({ ...d, devices: d.devices.filter((x) => x.id !== id), repairs: d.repairs.filter((r) => r.deviceId !== id) })), () => "Device deleted");
    },
    verifyTech: async (id) => { await run<{ user: UserRow }>(patch(`/api/admin/users/${id}`, { verified: true }), (r) => upsertUser(r.user), () => "Technician verified"); },
    toggleUser: async (id, active) => { await run<{ user: UserRow }>(patch(`/api/admin/users/${id}`, { active }), (r) => upsertUser(r.user), (r) => `${r.user.name} ${active ? "activated" : "suspended"}`); },
    toggleReminder: async (id) => { await run<{ reminder: Reminder }>(patch(`/api/reminders/${id}`), (r) => setData((d) => ({ ...d, reminders: d.reminders.map((x) => (x.id === id ? r.reminder : x)) }))); },
  };

  return (
    <AppContext.Provider value={value}>
      {children}
      <Toaster />
    </AppContext.Provider>
  );
}
