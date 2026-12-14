import { Router } from "express";
import { ObjectId } from "mongodb";
import { z } from "zod";
import { me, requireAuth } from "../auth";
import { db } from "../db";
import { ah, ApiError } from "../http";
import { publicUser, type UserDoc } from "../models";

const router = Router();
const schema = z.object({ active: z.boolean().optional(), verified: z.boolean().optional() }).refine((d) => d.active !== undefined || d.verified !== undefined, { message: "Nothing to update" });

router.patch("/users/:id", requireAuth("admin"), ah(async (req, res) => {
  const input = schema.parse(req.body);
  if (!ObjectId.isValid(req.params.id)) throw new ApiError(404, "User not found.");
  const id = new ObjectId(req.params.id);
  if (id.equals(me(req)._id) && input.active === false) throw new ApiError(400, "You can't suspend your own account.");
  const users = db().collection<UserDoc>("users");
  const target = await users.findOne({ _id: id });
  if (!target) throw new ApiError(404, "User not found.");
  const set: Partial<UserDoc> = {};
  if (input.active !== undefined) set.active = input.active;
  if (input.verified !== undefined && target.role === "technician") set.verified = input.verified;
  const user = await users.findOneAndUpdate({ _id: id }, { $set: set }, { returnDocument: "after" });
  if (!user) throw new ApiError(404, "User not found.");
  res.json({ user: publicUser(user) });
}));

export default router;
