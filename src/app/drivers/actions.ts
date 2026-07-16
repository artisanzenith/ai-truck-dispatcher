"use server";

import { redirect } from "next/navigation";
import { db, repo, nextId } from "@/lib/db";
import { getCurrentUser, hasRole } from "@/lib/auth";
import {
  requiredString,
  optionalString,
  optionalNumber,
  optionalDate,
  optionalId,
  oneOf,
  ValidationError
} from "@/lib/validation";
import type { DriverStatus } from "@/lib/types";

const STATUSES: DriverStatus[] = [
  "available",
  "on_duty",
  "off_duty",
  "inactive"
];
const CLASSES = ["A", "B", "C"] as const;

export async function createDriverAction(formData: FormData): Promise<void> {
  try {
    const actor = getCurrentUser();
    if (!hasRole(actor, "dispatcher")) {
      throw new ValidationError("Not authorized to manage drivers");
    }
    const driver = {
      id: nextId("drv"),
      companyId: actor!.companyId,
      firstName: requiredString(formData.get("firstName"), "First name", {
        max: 80
      }),
      lastName: requiredString(formData.get("lastName"), "Last name", {
        max: 80
      }),
      email: optionalString(formData.get("email")),
      phone: optionalString(formData.get("phone")),
      licenseNumber: requiredString(formData.get("licenseNumber"), "License #", {
        max: 40
      }),
      licenseState: requiredString(formData.get("licenseState"), "License state", {
        max: 4
      }),
      licenseClass: oneOf(formData.get("licenseClass"), CLASSES, "Class") as
        | "A"
        | "B"
        | "C",
      cdlExpiry: optionalDate(formData.get("cdlExpiry")) ?? new Date().toISOString(),
      hireDate: optionalDate(formData.get("hireDate")) ?? new Date().toISOString(),
      status: oneOf(formData.get("status"), STATUSES, "Status"),
      homeAddress: optionalString(formData.get("homeAddress")),
      emergencyContactName: optionalString(formData.get("emergencyContactName")),
      emergencyContactPhone: optionalString(formData.get("emergencyContactPhone")),
      payRatePerMile: optionalNumber(formData.get("payRatePerMile"), "Pay/mile", {
        min: 0
      }),
      notes: optionalString(formData.get("notes")),
      createdAt: new Date().toISOString()
    };
    await repo.create("drivers", driver as any);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Create failed";
    redirect(`/drivers/new?error=${encodeURIComponent(msg)}`);
  }
  redirect("/drivers");
}

export async function updateDriverAction(formData: FormData): Promise<void> {
  try {
    const id = requiredString(formData.get("id"), "Driver");
    const actor = getCurrentUser();
    if (!hasRole(actor, "dispatcher")) {
      throw new ValidationError("Not authorized to manage drivers");
    }
    const patch: any = {
      firstName: requiredString(formData.get("firstName"), "First name", {
        max: 80
      }),
      lastName: requiredString(formData.get("lastName"), "Last name", {
        max: 80
      }),
      email: optionalString(formData.get("email")),
      phone: optionalString(formData.get("phone")),
      licenseNumber: requiredString(formData.get("licenseNumber"), "License #", {
        max: 40
      }),
      licenseState: requiredString(formData.get("licenseState"), "License state", {
        max: 4
      }),
      licenseClass: oneOf(formData.get("licenseClass"), CLASSES, "Class") as
        | "A"
        | "B"
        | "C",
      cdlExpiry: optionalDate(formData.get("cdlExpiry")) ?? new Date().toISOString(),
      hireDate: optionalDate(formData.get("hireDate")) ?? new Date().toISOString(),
      status: oneOf(formData.get("status"), STATUSES, "Status"),
      homeAddress: optionalString(formData.get("homeAddress")),
      emergencyContactName: optionalString(formData.get("emergencyContactName")),
      emergencyContactPhone: optionalString(formData.get("emergencyContactPhone")),
      payRatePerMile: optionalNumber(formData.get("payRatePerMile"), "Pay/mile", {
        min: 0
      }),
      notes: optionalString(formData.get("notes"))
    };
    await repo.update("drivers", id, patch);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Update failed";
    const id = String(formData.get("id") || "");
    redirect(`/drivers/${id}/edit?error=${encodeURIComponent(msg)}`);
  }
  const id = String(formData.get("id") || "");
  redirect(`/drivers/${id}`);
}

export async function deleteDriverAction(id: string): Promise<void> {
  const actor = getCurrentUser();
  if (!hasRole(actor, "dispatcher")) return;
  const inUse = db.loads.some((l) => l.driverId === id);
  if (inUse) return;
  await repo.remove("drivers", id);
}

export async function setDriverStatusAction(
  id: string,
  status: DriverStatus
): Promise<void> {
  const actor = getCurrentUser();
  if (!hasRole(actor, "dispatcher")) return;
  if (!STATUSES.includes(status)) return;
  await repo.update("drivers", id, { status });
}
