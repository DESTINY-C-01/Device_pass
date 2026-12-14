import { Router } from "express";
import { z } from "zod";
import { hashPassword, signToken, userFromRequest, verifyPassword } from "../auth";
import { db } from "../db";
import { ah, ApiError } from "../http";
import { publicUser, type UserDoc } from "../models";

const router = Router();
const users = () => db().collection<UserDoc>("users");

const signup = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(80),
  email: z.string().trim().toLowerCase().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters").max(100),
  role: z.enum(["customer", "technician"]),
  speciality: z.string().trim().max(80).optional(),
});
const login = z.object({ email: z.string().trim().toLowerCase().email("Enter a valid email"), password: z.string().min(1, "Enter your password") });

router.post("/signup", ah(async (req, res) => {
  const input = signup.parse(req.body);
  if (await users().findOne({ email: input.email })) throw new ApiError(409, "An account with this email already exists.");
  const doc: UserDoc = {
    name: input.name, email: input.email, passwordHash: await hashPassword(input.password), role: input.role, active: true, createdAt: new Date(),
    ...(input.role === "technician" ? { verified: false, speciality: input.speciality || "General repairs" } : {}),
  };
  const { insertedId } = await users().insertOne({ ...doc });
  const user = { ...doc, _id: insertedId };
  res.status(201).json({ user: publicUser(user), token: signToken(user) });
}));

router.post("/login", ah(async (req, res) => {
  const { email, password } = login.parse(req.body);
  const user = await users().findOne({ email });
  if (!user || !(await verifyPassword(password, user.passwordHash))) throw new ApiError(401, "Invalid email or password.");
  if (!user.active) throw new ApiError(403, "This account has been suspended.");
  if (user.role === "admin") throw new ApiError(403, "Administrators sign in from the admin portal.");
  res.json({ user: publicUser(user), token: signToken(user) });
}));

// Separate admin entry point: only accepts admin accounts and never reveals whether a non-admin email exists.
router.post("/admin/login", ah(async (req, res) => {
  const { email, password } = login.parse(req.body);
  const user = await users().findOne({ email });
  if (!user || user.role !== "admin" || !(await verifyPassword(password, user.passwordHash))) throw new ApiError(401, "Invalid admin credentials.");
  if (!user.active) throw new ApiError(403, "This account has been suspended.");
  res.json({ user: publicUser(user), token: signToken(user) });
}));

router.get("/me", ah(async (req, res) => {
  const user = await userFromRequest(req);
  res.json({ user: user ? publicUser(user) : null });
}));

// Tokens are stateless; the client discards its token on logout.
router.post("/logout", (_req, res) => { res.json({ ok: true }); });

export default router;
