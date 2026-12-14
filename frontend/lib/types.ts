export type DeviceStatus = "active" | "under-repair" | "warranty-expiring";
export type RepairStatus = "requested" | "in-progress" | "completed";

export interface Device {
  id: string;
  name: string;
  brand: string;
  model: string;
  serial: string;
  image?: string; // resized data URL
  category: string;
  purchaseDate: string; // ISO date
  warrantyEnds: string; // ISO date
  status: DeviceStatus; // derived in the store, never persisted
}
export type RawDevice = Omit<Device, "status">;

export interface Repair {
  id: string;
  deviceId: string;
  deviceName: string;
  customer: string;
  issue: string;
  status: RepairStatus;
  notes: string[];
  date: string; // ISO
}

export interface Technician { id: string; name: string; speciality: string; verified: boolean }
export interface Reminder { id: string; title: string; due: string; done: boolean }
export interface Stat { label: string; value: number; hint: string }
export interface TimelineEvent { id: string; title: string; detail: string; date: string; done: boolean }

export type Role = "customer" | "technician" | "admin";
export interface UserRow { id: string; name: string; email: string; role: Role; active: boolean; verified?: boolean; speciality?: string }
