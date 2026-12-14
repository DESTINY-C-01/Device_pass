export type Role = "customer" | "technician" | "admin";
export type RepairStatus = "requested" | "in-progress" | "completed";

export interface RawDevice {
  id: string; name: string; brand: string; model: string; serial: string; category: string;
  purchaseDate: string; warrantyEnds: string; image?: string;
}
export interface Repair {
  id: string; deviceId: string; deviceName: string; customer: string; issue: string;
  status: RepairStatus; notes: string[]; date: string;
}
export interface Reminder { id: string; title: string; due: string; done: boolean }
