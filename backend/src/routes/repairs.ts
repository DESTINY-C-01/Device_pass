import { Router } from "express";
import { z } from "zod";
import { me, requireAuth, requireTech } from "../auth";
import { db, newRepairId } from "../db";
import { ah, ApiError } from "../http";
import type { DeviceDoc, RepairDoc } from "../models";
import type { RepairStatus } from "../types";

const router = Router();
const create = z.object({ deviceId: z.string().min(1), issue: z.string().trim().min(3, "Describe the problem").max(500) });
const update = z.discriminatedUnion("action", [
  z.object({ action: z.literal("advance") }),
  z.object({ action: z.literal("note"), text: z.string().trim().min(1, "Note can't be empty").max(500) }),
]);
const next: Record<RepairStatus, RepairStatus> = { requested: "in-progress", "in-progress": "completed", completed: "completed" };

router.post("/", requireAuth("customer"), ah(async (req, res) => {
  const { deviceId, issue } = create.parse(req.body);
  const user = me(req);
  const uid = user._id.toHexString();
  const device = await db().collection<DeviceDoc>("devices").findOne({ id: deviceId, ownerId: uid });
  if (!device) throw new ApiError(404, "Device not found.");
  const repair: RepairDoc = { id: newRepairId(), deviceId, deviceName: device.name, customer: user.name, customerId: uid, issue, status: "requested", notes: [], date: new Date().toISOString() };
  await db().collection<RepairDoc>("repairs").insertOne({ ...repair });
  res.status(201).json({ repair });
}));

router.patch("/:id", ...requireTech, ah(async (req, res) => {
  const input = update.parse(req.body);
  const repairs = db().collection<RepairDoc>("repairs");
  const current = await repairs.findOne({ id: req.params.id });
  if (!current) throw new ApiError(404, "Repair not found.");
  const change = input.action === "advance"
    ? { $set: { status: next[current.status], technicianId: me(req)._id.toHexString() } }
    : { $push: { notes: input.text } };
  const repair = await repairs.findOneAndUpdate({ id: req.params.id }, change, { returnDocument: "after", projection: { _id: 0 } });
  res.json({ repair });
}));

export default router;
