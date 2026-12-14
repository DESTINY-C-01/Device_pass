import type { RawDevice, Reminder, Repair } from "./types";

export const seedDevices: RawDevice[] = [
  { id: "DP-7F3A-2291", name: 'MacBook Pro 14"', brand: "Apple", model: "MacBook Pro M3", serial: "C02XK1ABJG5H", category: "Laptop", purchaseDate: "2024-03-15", warrantyEnds: "2027-03-15" },
  { id: "DP-1B9C-4410", name: "iPhone 15", brand: "Apple", model: "A3090", serial: "F2LXQ0R9P1", category: "Phone", purchaseDate: "2024-01-20", warrantyEnds: "2027-01-20" },
  { id: "DP-88DE-0732", name: "Galaxy Tab S9", brand: "Samsung", model: "SM-X710", serial: "R52W30ABCD", category: "Tablet", purchaseDate: "2024-01-05", warrantyEnds: "2027-01-05" },
  { id: "DP-5C21-9984", name: "Sony A7 IV", brand: "Sony", model: "ILCE-7M4", serial: "4012345", category: "Camera", purchaseDate: "2025-08-10", warrantyEnds: "2028-08-10" },
];
const C = "Ada Obi";
export const seedRepairs: Repair[] = [
  { id: "R-101", deviceId: "DP-1B9C-4410", deviceName: "iPhone 15", customer: C, issue: "Cracked screen", status: "in-progress", notes: ["Replacement screen ordered"], date: "2026-12-10" },
  { id: "R-100", deviceId: "DP-7F3A-2291", deviceName: 'MacBook Pro 14"', customer: C, issue: "Battery service", status: "completed", notes: ["Battery replaced", "Diagnostics passed"], date: "2026-10-12" },
  { id: "R-099", deviceId: "DP-5C21-9984", deviceName: "Sony A7 IV", customer: C, issue: "Sensor cleaning", status: "completed", notes: ["Sensor cleaned"], date: "2026-06-02" },
  { id: "R-102", deviceId: "EXT-1", deviceName: "Dell XPS 13", customer: "Tunde Adeyemi", issue: "Battery swelling", status: "requested", notes: [], date: "2026-12-12" },
  { id: "R-103", deviceId: "EXT-2", deviceName: "HP LaserJet Pro", customer: "Ngozi Eze", issue: "Paper jam", status: "requested", notes: [], date: "2026-12-12" },
  { id: "R-104", deviceId: "EXT-3", deviceName: "Lenovo ThinkPad", customer: "Emeka Obi", issue: "Keyboard not responding", status: "in-progress", notes: ["Keyboard ribbon reseated"], date: "2026-12-09" },
];
export const seedReminders: Reminder[] = [
  { id: "M-1", title: "Clean laptop fans · MacBook Pro", due: "2026-12-18", done: false },
  { id: "M-2", title: "Back up all devices", due: "2026-12-30", done: false },
  { id: "M-3", title: "Battery health check · iPhone 15", due: "2027-01-05", done: false },
  { id: "M-4", title: "Sensor cleaning · Sony A7 IV", due: "2027-02-01", done: false },
];
