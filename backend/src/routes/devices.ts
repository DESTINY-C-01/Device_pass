import { Router } from "express";
import { z } from "zod";
import { me, requireAuth } from "../auth";
import { db, newDeviceId, newReminderId } from "../db";
import { ah, ApiError } from "../http";
import type { DeviceDoc, ReminderDoc, RepairDoc } from "../models";

const router = Router();
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date");
const text = (label: string, max = 80) => z.string().trim().min(1, `${label} is required`).max(max);
const schema = z.object({
  name: text("Device name"), category: text("Category", 30), brand: text("Brand"), model: text("Model"), serial: text("Serial number", 60),
  purchaseDate: date, warrantyEnds: date,
  image: z.string().startsWith("data:image/").max(400_000, "Image is too large").optional(),
}).refine((d) => d.warrantyEnds >= d.purchaseDate, { message: "Warranty end date must be after the purchase date" });

router.post("/", requireAuth("customer"), ah(async (req, res) => {
  const input = schema.parse(req.body);
  const device: DeviceDoc = { ...input, id: newDeviceId(), ownerId: me(req)._id.toHexString(), createdAt: new Date() };
  const reminder: ReminderDoc = {
    id: newReminderId(), ownerId: device.ownerId, title: `Battery & health check · ${device.name}`,
    due: new Date(Date.now() + 90 * 864e5).toISOString().slice(0, 10), done: false,
  };
  await db().collection<DeviceDoc>("devices").insertOne({ ...device });
  await db().collection<ReminderDoc>("reminders").insertOne({ ...reminder });
  res.status(201).json({ device, reminder });
}));

router.delete("/:id", requireAuth("customer", "admin"), ah(async (req, res) => {
  const user = me(req);
  const devices = db().collection<DeviceDoc>("devices");
  const device = await devices.findOne({ id: req.params.id });
  if (!device || (user.role === "customer" && device.ownerId !== user._id.toHexString())) throw new ApiError(404, "Device not found.");
  await devices.deleteOne({ id: req.params.id });
  await db().collection<RepairDoc>("repairs").deleteMany({ deviceId: req.params.id });
  res.json({ ok: true });
}));

export default router;
