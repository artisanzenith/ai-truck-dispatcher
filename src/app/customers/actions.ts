"use server";

import { redirect } from "next/navigation";
import { db, repo, nextId } from "@/lib/db";
import { getCurrentUser, hasRole } from "@/lib/auth";
import {
  requiredString,
  optionalString,
  oneOf,
  ValidationError
} from "@/lib/validation";
import type { PartyType } from "@/lib/types";

const TYPES: PartyType[] = ["shipper", "receiver", "customer"];

export async function createCustomerAction(formData: FormData): Promise<void> {
  try {
    const actor = getCurrentUser();
    if (!hasRole(actor, "dispatcher")) {
      throw new ValidationError("Not authorized to manage customers");
    }
    const customer = {
      id: nextId("cus"),
      companyId: actor!.companyId,
      name: requiredString(formData.get("name"), "Name", { max: 160 }),
      partyType: oneOf(formData.get("partyType"), TYPES, "Type") as PartyType,
      contactName: optionalString(formData.get("contactName")),
      email: optionalString(formData.get("email")),
      phone: optionalString(formData.get("phone")),
      address: optionalString(formData.get("address")),
      city: optionalString(formData.get("city")),
      state: optionalString(formData.get("state")),
      zip: optionalString(formData.get("zip")),
      notes: optionalString(formData.get("notes")),
      createdAt: new Date().toISOString()
    };
    await repo.create("customers", customer as any);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Create failed";
    redirect(`/customers/new?error=${encodeURIComponent(msg)}`);
  }
  redirect("/customers");
}

export async function updateCustomerAction(formData: FormData): Promise<void> {
  try {
    const id = requiredString(formData.get("id"), "Customer");
    const actor = getCurrentUser();
    if (!hasRole(actor, "dispatcher")) {
      throw new ValidationError("Not authorized to manage customers");
    }
    const patch: any = {
      name: requiredString(formData.get("name"), "Name", { max: 160 }),
      partyType: oneOf(formData.get("partyType"), TYPES, "Type") as PartyType,
      contactName: optionalString(formData.get("contactName")),
      email: optionalString(formData.get("email")),
      phone: optionalString(formData.get("phone")),
      address: optionalString(formData.get("address")),
      city: optionalString(formData.get("city")),
      state: optionalString(formData.get("state")),
      zip: optionalString(formData.get("zip")),
      notes: optionalString(formData.get("notes"))
    };
    await repo.update("customers", id, patch);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Update failed";
    const id = String(formData.get("id") || "");
    redirect(`/customers/${id}/edit?error=${encodeURIComponent(msg)}`);
  }
  const id = String(formData.get("id") || "");
  redirect("/customers");
}

export async function deleteCustomerAction(id: string): Promise<void> {
  const actor = getCurrentUser();
  if (!hasRole(actor, "dispatcher")) return;
  await repo.remove("customers", id);
}
