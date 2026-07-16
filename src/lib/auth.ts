import crypto from "crypto";
import { cookies } from "next/headers";
import { db } from "@/lib/db";
import { verifyPassword } from "@/lib/password";
import type { User, UserRole } from "@/lib/types";

const COOKIE = "dispatch_session";
const SECRET = process.env.SESSION_SECRET || "dev-insecure-secret-change-me";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function sign(value: string): string {
  const hmac = crypto.createHmac("sha256", SECRET).update(value).digest("hex");
  return `${value}.${hmac}`;
}

function unsign(signed: string): string | null {
  const idx = signed.lastIndexOf(".");
  if (idx === -1) return null;
  const value = signed.slice(0, idx);
  const mac = signed.slice(idx + 1);
  const expected = crypto
    .createHmac("sha256", SECRET)
    .update(value)
    .digest("hex");
  const a = Buffer.from(mac);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return null;
  if (!crypto.timingSafeEqual(a, b)) return null;
  return value;
}

export function createSession(userId: string): void {
  const signed = sign(userId);
  cookies().set(COOKIE, signed, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE
  });
}

export function destroySession(): void {
  cookies().delete(COOKIE);
}

export function getCurrentUser(): User | null {
  const raw = cookies().get(COOKIE)?.value;
  if (!raw) return null;
  const userId = unsign(raw);
  if (!userId) return null;
  const user = db.users.find((u) => u.id === userId);
  if (!user || !user.active) return null;
  // Never leak the password hash to callers.
  const { passwordHash, ...safe } = user;
  void passwordHash;
  return safe;
}

export function authenticate(
  email: string,
  password: string
): User | null {
  const user = db.users.find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase()
  );
  if (!user || !user.active) return null;
  if (!user.passwordHash || !verifyPassword(password, user.passwordHash)) {
    return null;
  }
  const { passwordHash, ...safe } = user;
  void passwordHash;
  return safe;
}

const ROLE_RANK: Record<UserRole, number> = {
  super_admin: 5,
  company_admin: 4,
  dispatcher: 3,
  fleet_manager: 2,
  driver: 1
};

export function hasRole(user: User | null, min: UserRole): boolean {
  if (!user) return false;
  return (ROLE_RANK[user.role] ?? 0) >= (ROLE_RANK[min] ?? 0);
}

export function requireUser(): User {
  const user = getCurrentUser();
  if (!user) {
    throw new Error("UNAUTHENTICATED");
  }
  return user;
}
