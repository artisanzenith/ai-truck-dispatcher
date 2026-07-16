"use server";

import { redirect } from "next/navigation";
import { db, repo, nextId } from "@/lib/db";
import { getCurrentUser, hasRole } from "@/lib/auth";
import {
  requiredString,
  optionalString,
  optionalNumber,
  ValidationError
} from "@/lib/validation";

export async function createBrokerAction(formData: FormData): Promise<void> {
  try {
    const actor = getCurrentUser();
    if (!hasRole(actor, "dispatcher")) {
      throw new ValidationError("Not authorized to manage brokers");
    }
    const broker = {
      id: nextId("brk"),
      companyId: actor!.companyId,
      name: requiredString(formData.get("name"), "Name", { max: 160 }),
      mcNumber: optionalString(formData.get("mcNumber")),
      primaryContact: optionalString(formData.get("primaryContact")),
      email: optionalString(formData.get("email")),
      phone: optionalString(formData.get("phone")),
      factoringCompany: optionalString(formData.get("factoringCompany")),
      creditLimit: optionalNumber(formData.get("creditLimit"), "Credit limit", {
        min: 0
      }),
      rating: optionalNumber(formData.get("rating"), "Rating", {
        min: 0,
        max: 5
      }),
      notes: optionalString(formData.get("notes")),
      createdAt: new Date().toISOString()
    };
    await repo.create("brokers", broker as any);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Create failed";
    redirect(`/brokers/new?error=${encodeURIComponent(msg)}`);
  }
  redirect("/brokers");
}

export async function updateBrokerAction(formData: FormData): Promise<void> {
  try {
    const id = requiredString(formData.get("id"), "Broker");
    const actor = getCurrentUser();
    if (!hasRole(actor, "dispatcher")) {
      throw new ValidationError("Not authorized to manage brokers");
    }
    const patch: any = {
      name: requiredString(formData.get("name"), "Name", { max: 160 }),
      mcNumber: optionalString(formData.get("mcNumber")),
      primaryContact: optionalString(formData.get("primaryContact")),
      email: optionalString(formData.get("email")),
      phone: optionalString(formData.get("phone")),
      factoringCompany: optionalString(formData.get("factoringCompany")),
      creditLimit: optionalNumber(formData.get("creditLimit"), "Credit limit", {
        min: 0
      }),
      rating: optionalNumber(formData.get("rating"), "Rating", { min: 0, max: 5 }),
      notes: optionalString(formData.get("notes"))
    };
    await repo.update("brokers", id, patch);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Update failed";
    const id = String(formData.get("id") || "");
    redirect(`/brokers/${id}/edit?error=${encodeURIComponent(msg)}`);
  }
  const id = String(formData.get("id") || "");
  redirect("/brokers");
}

export async function deleteBrokerAction(id: string): Promise<void> {
  const actor = getCurrentUser();
  if (!hasRole(actor, "dispatcher")) return;
  await repo.remove("brokers", id);
}
