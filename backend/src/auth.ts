import bcrypt from "bcryptjs";
import type { NextFunction, Request, RequestHandler, Response } from "express";
import jwt from "jsonwebtoken";
import { ObjectId, type WithId } from "mongodb";
import { config } from "./config";
import { db } from "./db";
import { ApiError } from "./http";
import type { UserDoc } from "./models";
import type { Role } from "./types";

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express { interface Request { user?: WithId<UserDoc> } }
}

export const hashPassword = (pw: string) => bcrypt.hash(pw, 10);
export const verifyPassword = (pw: string, hash: string) => bcrypt.compare(pw, hash);
export const signToken = (u: WithId<UserDoc>) => jwt.sign({ role: u.role }, config.jwtSecret, { subject: u._id.toHexString(), expiresIn: "7d" });

/** Reads `Authorization: Bearer <jwt>` and re-loads the user so suspensions apply immediately. */
export async function userFromRequest(req: Request): Promise<WithId<UserDoc> | null> {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) return null;
  try {
    const payload = jwt.verify(header.slice(7), config.jwtSecret) as jwt.JwtPayload;
    const user = await db().collection<UserDoc>("users").findOne({ _id: new ObjectId(payload.sub) });
    return user && user.active ? user : null;
  } catch {
    return null;
  }
}

export const requireAuth = (...roles: Role[]): RequestHandler => (req: Request, _res: Response, next: NextFunction) => {
  userFromRequest(req).then((user) => {
    if (!user) throw new ApiError(401, "Please log in.");
    if (roles.length && !roles.includes(user.role)) throw new ApiError(403, "You don't have access to this.");
    req.user = user;
    next();
  }).catch(next);
};

/** Technicians must be verified by an admin before they can update repairs. */
const verifiedGate: RequestHandler = (req, _res, next) => {
  if (req.user?.role === "technician" && !req.user.verified) return next(new ApiError(403, "Your technician account is awaiting admin verification."));
  next();
};
export const requireTech: RequestHandler[] = [requireAuth("technician", "admin"), verifiedGate];

export const me = (req: Request) => req.user as WithId<UserDoc>;
