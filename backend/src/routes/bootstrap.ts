import { Router } from "express";
import { me, requireAuth } from "../auth";
import { db } from "../db";
import { ah } from "../http";
import { publicUser, type DeviceDoc, type ReminderDoc, type RepairDoc, type UserDoc } from "../models";

const router = Router();

/** One role-scoped payload that hydrates the whole client store. */
router.get("/", requireAuth(), ah(async (req, res) => {
  const user = me(req);
  const uid = user._id.toHexString();
  const customer = user.role === "customer";
  const hide = { projection: { _id: 0 } };
  const [devices, repairs, reminders, users] = await Promise.all([
    db().collection<DeviceDoc>("devices").find(customer ? { ownerId: uid } : {}, hide).sort({ createdAt: -1 }).toArray(),
    db().collection<RepairDoc>("repairs").find(customer ? { customerId: uid } : {}, hide).sort({ date: -1 }).toArray(),
    customer ? db().collection<ReminderDoc>("reminders").find({ ownerId: uid }, hide).sort({ due: 1 }).toArray() : Promise.resolve([]),
    user.role === "admin" ? db().collection<UserDoc>("users").find({}).sort({ createdAt: 1 }).toArray() : Promise.resolve([]),
  ]);
  res.json({ me: publicUser(user), devices, repairs, reminders, users: users.map(publicUser) });
}));

export default router;
