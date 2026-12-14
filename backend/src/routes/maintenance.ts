import { Router } from "express";
import { ObjectId } from "mongodb";
import { z } from "zod";
import { me, requireTech } from "../auth";
import { db, newRepairId } from "../db";
import { ah, ApiError } from "../http";
import type { DeviceDoc, RepairDoc, UserDoc } from "../models";

const router = Router();
const schema = z.object({ deviceId: z.string().min(1), text: z.string().trim().min(3, "Describe the work performed").max(500) });

router.post("/", ...requireTech, ah(async (req, res) => {
  const { deviceId, text } = schema.parse(req.body);
  const device = await db().collection<DeviceDoc>("devices").findOne({ id: deviceId });
  if (!device) throw new ApiError(404, "Device not found.");
  const owner = ObjectId.isValid(device.ownerId) ? await db().collection<UserDoc>("users").findOne({ _id: new ObjectId(device.ownerId) }) : null;
  const repair: RepairDoc = {
    id: newRepairId(), deviceId, deviceName: device.name, customer: owner?.name ?? "Unknown", customerId: device.ownerId,
    issue: `Maintenance: ${text}`, status: "completed", notes: [], date: new Date().toISOString(), technicianId: me(req)._id.toHexString(),
  };
  await db().collection<RepairDoc>("repairs").insertOne({ ...repair });
  res.status(201).json({ repair });
}));

export default router;
