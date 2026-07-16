"use server";

import { redirect } from "next/navigation";
import { db, repo, nextId } from "@/lib/db";
import { getCurrentUser, hasRole } from "@/lib/auth";
import {
  requiredString,
  optionalString,
  optionalNumber,
  optionalDate,
  oneOf,
  ValidationError
} from "@/lib/validation";
import type { TruckStatus } from "@/lib/types";

const STATUSES: TruckStatus[] = [
  "available",
  "in_use",
  "maintenance",
  "out_of_service"
];

export async function createTruckAction(formData: FormData): Promise<void> {
  try {
    const actor = getCurrentUser();
    if (!hasRole(actor, "fleet_manager")) {
      throw new ValidationError("Not authorized to manage trucks");
    }
    const truck = {
      id: nextId("trk"),
      companyId: actor!.companyId,
      unitNumber: requiredString(formData.get("unitNumber"), "Unit #", {
        max: 20
      }),
      vin: requiredString(formData.get("vin"), "VIN", { max: 30 }),
      make: optionalString(formData.get("make")),
      model: optionalString(formData.get("model")),
      year: optionalNumber(formData.get("year"), "Year", {
        min: 1980,
        max: 2100,
        integer: true
      }),
      plate: optionalString(formData.get("plate")),
      plateState: optionalString(formData.get("plateState")),
      status: oneOf(formData.get("status"), STATUSES, "Status"),
      mileage: optionalNumber(formData.get("mileage"), "Mileage", {
        min: 0,
        integer: true
      }) ?? 0,
      lastInspection: optionalDate(formData.get("lastInspection")),
      nextInspectionDue: optionalDate(formData.get("nextInspectionDue")),
      insuranceExpiry: optionalDate(formData.get("insuranceExpiry")),
      registrationExpiry: optionalDate(formData.get("registrationExpiry")),
      notes: optionalString(formData.get("notes")),
      createdAt: new Date().toISOString()
    };
    await repo.create("trucks", truck as any);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Create failed";
    redirect(`/trucks/new?error=${encodeURIComponent(msg)}`);
  }
  redirect("/trucks");
}

export async function updateTruckAction(formData: FormData): Promise<void> {
  try {
    const id = requiredString(formData.get("id"), "Truck");
    const actor = getCurrentUser();
    if (!hasRole(actor, "fleet_manager")) {
      throw new ValidationError("Not authorized to manage trucks");
    }
    const patch: any = {
      unitNumber: requiredString(formData.get("unitNumber"), "Unit #", {
        max: 20
      }),
      vin: requiredString(formData.get("vin"), "VIN", { max: 30 }),
      make: optionalString(formData.get("make")),
      model: optionalString(formData.get("model")),
      year: optionalNumber(formData.get("year"), "Year", {
        min: 1980,
        max: 2100,
        integer: true
      }),
      plate: optionalString(formData.get("plate")),
      plateState: optionalString(formData.get("plateState")),
      status: oneOf(formData.get("status"), STATUSES, "Status"),
      mileage: optionalNumber(formData.get("mileage"), "Mileage", {
        min: 0,
        integer: true
      }) ?? 0,
      lastInspection: optionalDate(formData.get("lastInspection")),
      nextInspectionDue: optionalDate(formData.get("nextInspectionDue")),
      insuranceExpiry: optionalDate(formData.get("insuranceExpiry")),
      registrationExpiry: optionalDate(formData.get("registrationExpiry")),
      notes: optionalString(formData.get("notes"))
    };
    await repo.update("trucks", id, patch);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Update failed";
    const id = String(formData.get("id") || "");
    redirect(`/trucks/${id}/edit?error=${encodeURIComponent(msg)}`);
  }
  const id = String(formData.get("id") || "");
  redirect(`/trucks/${id}`);
}

export async function deleteTruckAction(id: string): Promise<void> {
  const actor = getCurrentUser();
  if (!hasRole(actor, "fleet_manager")) return;
  const inUse = db.loads.some((l) => l.truckId === id);
  if (inUse) return;
  await repo.remove("trucks", id);
}
