import { Router } from "express";
import { me, requireAuth } from "../auth";
import { db } from "../db";
import { ah, ApiError } from "../http";
import type { ReminderDoc } from "../models";

const router = Router();

router.patch("/:id", requireAuth("customer"), ah(async (req, res) => {
  const reminders = db().collection<ReminderDoc>("reminders");
  const filter = { id: req.params.id, ownerId: me(req)._id.toHexString() };
  const current = await reminders.findOne(filter);
  if (!current) throw new ApiError(404, "Reminder not found.");
  const reminder = await reminders.findOneAndUpdate(filter, { $set: { done: !current.done } }, { returnDocument: "after", projection: { _id: 0 } });
  res.json({ reminder });
}));

export default router;
