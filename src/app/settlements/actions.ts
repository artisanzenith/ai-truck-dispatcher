"use server";

import { redirect } from "next/navigation";
import { db, repo, nextId } from "@/lib/db";
import { getCurrentUser, hasRole } from "@/lib/auth";
import {
  requiredString,
  optionalNumber,
  optionalDate,
  ValidationError
} from "@/lib/validation";
import type { SettlementStatus } from "@/lib/types";

const STATUSES: SettlementStatus[] = ["draft", "pending", "paid"];

export async function createSettlementAction(formData: FormData): Promise<void> {
  try {
    const actor = getCurrentUser();
    if (!actor || !hasRole(actor, "dispatcher")) {
      throw new ValidationError("Not authorized to manage settlements");
    }
    const settlement = {
      id: nextId("stl"),
      companyId: actor.companyId,
      driverId: requiredString(formData.get("driverId"), "Driver"),
      periodStart: requiredString(formData.get("periodStart"), "Period start"),
      periodEnd: requiredString(formData.get("periodEnd"), "Period end"),
      status: formData.get("status") as SettlementStatus || "draft",
      lines: [],
      totalGross: 0,
      totalDeductions: 0,
      totalNet: 0,
      createdAt: new Date().toISOString()
    };
    await repo.create("settlements", settlement as any);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Create failed";
    redirect(`/settlements/new?error=${encodeURIComponent(msg)}`);
  }
  redirect("/settlements");
}

export async function updateSettlementAction(formData: FormData): Promise<void> {
  try {
    const id = requiredString(formData.get("id"), "Settlement");
    const actor = getCurrentUser();
    if (!actor || !hasRole(actor, "dispatcher")) {
      throw new ValidationError("Not authorized to manage settlements");
    }
    const patch: any = {
      driverId: requiredString(formData.get("driverId"), "Driver"),
      periodStart: requiredString(formData.get("periodStart"), "Period start"),
      periodEnd: requiredString(formData.get("periodEnd"), "Period end"),
      status: formData.get("status") as SettlementStatus || "draft",
      paidDate: optionalDate(formData.get("paidDate"))
    };
    await repo.update("settlements", id, patch);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Update failed";
    const id = String(formData.get("id") || "");
    redirect(`/settlements/${id}/edit?error=${encodeURIComponent(msg)}`);
  }
  const id = String(formData.get("id") || "");
  redirect(`/settlements/${id}`);
}

export async function deleteSettlementAction(id: string): Promise<void> {
  const actor = getCurrentUser();
  if (!actor || !hasRole(actor, "dispatcher")) return;
  await repo.remove("settlements", id);
}