"use client";

import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { api, getToken, setToken } from "./api";
import type { Role } from "./types";

export type { Role };
export interface Session { id: string; name: string; email: string; role: Role; verified?: boolean }
export interface SignUpInput { name: string; email: string; password: string; role: "customer" | "technician" }
export const home: Record<Role, string> = { customer: "/dashboard", technician: "/technician", admin: "/admin" };

interface AuthCtx {
  session: Session | null;
  loaded: boolean;
  signIn: (email: string, password: string) => Promise<Session>;
  signUp: (input: SignUpInput) => Promise<Session>;
  adminSignIn: (email: string, password: string) => Promise<Session>;
  signOut: () => Promise<void>;
}
const Ctx = createContext<AuthCtx | null>(null);

export function useAuth(): AuthCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth must be used inside <AuthProvider>");
  return c;
}

/** Session = JWT from the backend, kept in localStorage and sent as a Bearer token (see lib/api.ts). */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!getToken()) { setLoaded(true); return; }
    api<{ user: Session | null }>("/api/auth/me")
      .then((r) => { setSession(r.user); if (!r.user) setToken(null); })
      .catch(() => setSession(null))
      .finally(() => setLoaded(true));
  }, []);

  const signIn: AuthCtx["signIn"] = async (email, password) => {
    const r = await api<{ user: Session; token: string }>("/api/auth/login", { method: "POST", body: { email, password } });
    setToken(r.token);
    setSession(r.user);
    return r.user;
  };
  const adminSignIn: AuthCtx["adminSignIn"] = async (email, password) => {
    const r = await api<{ user: Session; token: string }>("/api/auth/admin/login", { method: "POST", body: { email, password } });
    setToken(r.token);
    setSession(r.user);
    return r.user;
  };
  const signUp: AuthCtx["signUp"] = async (input) => {
    const r = await api<{ user: Session; token: string }>("/api/auth/signup", { method: "POST", body: input });
    setToken(r.token);
    setSession(r.user);
    return r.user;
  };
  const signOut = async () => {
    setSession(null);
    setToken(null);
  };
  return <Ctx.Provider value={{ session, loaded, signIn, signUp, adminSignIn, signOut }}>{children}</Ctx.Provider>;
}

export function Guard({ role, children }: { role: Role; children: ReactNode }) {
  const { session, loaded } = useAuth();
  const router = useRouter();
  const allowed = !!session && session.role === role;
  useEffect(() => {
    if (loaded && !allowed) router.replace(session ? home[session.role] : role === "admin" ? "/admin/login" : "/login");
  }, [loaded, allowed, session, router]);
  return allowed ? <>{children}</> : null;
}
