"use server";

import { redirect } from "next/navigation";
import { db, repo, nextId, saveDb } from "@/lib/db";
import { getCurrentUser, hasRole } from "@/lib/auth";
import { hashPassword } from "@/lib/password";
import {
  requiredString,
  optionalString,
  oneOf,
  ValidationError
} from "@/lib/validation";
import type { UserRole } from "@/lib/types";

const ROLES: UserRole[] = [
  "super_admin",
  "company_admin",
  "dispatcher",
  "fleet_manager",
  "driver"
];

export async function createUserAction(formData: FormData): Promise<void> {
  try {
    const actor = getCurrentUser();
    if (!hasRole(actor, "company_admin")) {
      throw new ValidationError("Only company admins can manage users");
    }
    const name = requiredString(formData.get("name"), "Name", { max: 120 });
    const email = requiredString(formData.get("email"), "Email", { max: 200 });
    const role = oneOf(formData.get("role"), ROLES, "Role");
    const phone = optionalString(formData.get("phone"));
    const password = requiredString(formData.get("password"), "Password", {
      min: 8
    });

    const exists = db.users.some(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (exists) throw new ValidationError("Email already in use", "Email");

    const user = {
      id: nextId("usr"),
      companyId: actor!.companyId,
      name,
      email,
      role,
      phone,
      active: true,
      passwordHash: hashPassword(password),
      createdAt: new Date().toISOString()
    };
    await repo.create("users", user as any);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Create failed";
    redirect(`/users/new?error=${encodeURIComponent(msg)}`);
  }
  redirect("/users");
}

export async function updateUserAction(formData: FormData): Promise<void> {
  try {
    const id = requiredString(formData.get("id"), "User");
    const actor = getCurrentUser();
    if (!hasRole(actor, "company_admin")) {
      throw new ValidationError("Only company admins can manage users");
    }
    const name = requiredString(formData.get("name"), "Name", { max: 120 });
    const email = requiredString(formData.get("email"), "Email", { max: 200 });
    const role = oneOf(formData.get("role"), ROLES, "Role");
    const phone = optionalString(formData.get("phone"));
    const active = formData.get("active") === "on";
    const password = optionalString(formData.get("password"), 200);

    const dup = db.users.find(
      (u) => u.id !== id && u.email.toLowerCase() === email.toLowerCase()
    );
    if (dup) throw new ValidationError("Email already in use", "Email");

    const patch: any = { name, email, role, phone, active };
    if (password && password.length >= 8) {
      patch.passwordHash = hashPassword(password);
    }
    await repo.update("users", id, patch);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Update failed";
    const id = String(formData.get("id") || "");
    redirect(`/users/${id}/edit?error=${encodeURIComponent(msg)}`);
  }
  redirect("/users");
}

export async function deleteUserAction(id: string): Promise<void> {
  const actor = getCurrentUser();
  if (!hasRole(actor, "company_admin")) return;
  if (actor?.id === id) return;
  await repo.remove("users", id);
}

export async function toggleUserActiveAction(id: string): Promise<void> {
  const actor = getCurrentUser();
  if (!hasRole(actor, "company_admin")) return;
  const user = db.users.find((u) => u.id === id);
  if (!user) return;
  await repo.update("users", id, { active: !user.active });
  saveDb();
}
