import type { WithId } from "mongodb";
import type { RawDevice, Reminder, Repair, Role } from "./types";

export interface UserDoc { name: string; email: string; passwordHash: string; role: Role; active: boolean; verified?: boolean; speciality?: string; createdAt: Date }
export interface DeviceDoc extends RawDevice { ownerId: string; createdAt: Date }
export interface RepairDoc extends Repair { customerId: string; technicianId?: string }
export interface ReminderDoc extends Reminder { ownerId: string }

export const publicUser = (u: WithId<UserDoc>) => ({
  id: u._id.toHexString(),
  name: u.name,
  email: u.email,
  role: u.role,
  active: u.active,
  ...(u.role === "technician" ? { verified: !!u.verified, speciality: u.speciality } : {}),
});
