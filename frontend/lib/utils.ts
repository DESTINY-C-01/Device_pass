import type { Device, Repair, RepairStatus } from "./types";

export const daysLeft = (iso: string) => Math.ceil((new Date(iso).getTime() - Date.now()) / 86_400_000);
export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export const repairLabel: Record<RepairStatus, string> = {
  requested: "Requested",
  "in-progress": "In progress",
  completed: "Completed",
};

export function download(name: string, text: string, type = "text/plain") {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}

export function deviceReport(d: Device, repairs: Repair[]) {
  return [
    "DEVICEPASS REPORT", `ID: ${d.id}`, `Device: ${d.name} (${d.brand} ${d.model})`, `Serial: ${d.serial}`,
    `Purchased: ${fmtDate(d.purchaseDate)}`, `Warranty ends: ${fmtDate(d.warrantyEnds)}`, "", "REPAIR HISTORY",
    ...(repairs.length ? repairs.map((r) => `- ${fmtDate(r.date)} | ${r.issue} | ${repairLabel[r.status]}${r.notes.length ? ` | ${r.notes.join("; ")}` : ""}`) : ["- No repairs recorded"]),
  ].join("\n");
}

export function repairsCsv(repairs: Repair[]) {
  const rows = repairs.map((r) => [r.id, r.deviceName, r.customer, r.issue, r.status, r.date].map((v) => `"${v}"`).join(","));
  return ["id,device,customer,issue,status,date", ...rows].join("\n");
}

const csv = (head: string[], rows: string[][]) => [head.join(","), ...rows.map((r) => r.map((v) => `"${v}"`).join(","))].join("\n");
export const devicesCsv = (ds: Device[]) => csv(["id", "name", "brand", "model", "serial", "category", "purchased", "warranty_ends", "status"], ds.map((d) => [d.id, d.name, d.brand, d.model, d.serial, d.category, d.purchaseDate, d.warrantyEnds, d.status]));
export const techsCsv = (ts: { id: string; name: string; speciality: string; verified: boolean }[]) => csv(["id", "name", "speciality", "verified"], ts.map((t) => [t.id, t.name, t.speciality, String(t.verified)]));

/** Repairs bucketed by calendar month for the last `months` months (oldest first). */
export function repairsPerMonth(repairs: Repair[], months = 6) {
  const now = new Date();
  const labels: string[] = [];
  const values: number[] = [];
  for (let i = months - 1; i >= 0; i--) {
    const m = new Date(now.getFullYear(), now.getMonth() - i, 1);
    labels.push(m.toLocaleDateString("en-GB", { month: "short" }));
    values.push(repairs.filter((r) => { const x = new Date(r.date); return x.getFullYear() === m.getFullYear() && x.getMonth() === m.getMonth(); }).length);
  }
  return { labels, values };
}
