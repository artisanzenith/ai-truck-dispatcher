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
import type { TrailerStatus, TrailerType } from "@/lib/types";

const STATUSES: TrailerStatus[] = [
  "available",
  "in_use",
  "maintenance",
  "out_of_service"
];
const TYPES: TrailerType[] = [
  "dry_van",
  "reefer",
  "flatbed",
  "step_deck",
  "tanker",
  "lowboy"
];

export async function createTrailerAction(formData: FormData): Promise<void> {
  try {
    const actor = getCurrentUser();
    if (!hasRole(actor, "fleet_manager")) {
      throw new ValidationError("Not authorized to manage trailers");
    }
    const trailer = {
      id: nextId("trl"),
      companyId: actor!.companyId,
      unitNumber: requiredString(formData.get("unitNumber"), "Unit #", {
        max: 20
      }),
      vin: requiredString(formData.get("vin"), "VIN", { max: 30 }),
      trailerType: oneOf(formData.get("trailerType"), TYPES, "Type") as TrailerType,
      make: optionalString(formData.get("make")),
      year: optionalNumber(formData.get("year"), "Year", {
        min: 1980,
        max: 2100,
        integer: true
      }),
      plate: optionalString(formData.get("plate")),
      plateState: optionalString(formData.get("plateState")),
      status: oneOf(formData.get("status"), STATUSES, "Status"),
      lengthFeet: optionalNumber(formData.get("lengthFeet"), "Length", {
        min: 0,
        integer: true
      }),
      capacityLbs: optionalNumber(formData.get("capacityLbs"), "Capacity", {
        min: 0,
        integer: true
      }),
      lastInspection: optionalDate(formData.get("lastInspection")),
      nextInspectionDue: optionalDate(formData.get("nextInspectionDue")),
      notes: optionalString(formData.get("notes")),
      createdAt: new Date().toISOString()
    };
    await repo.create("trailers", trailer as any);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Create failed";
    redirect(`/trailers/new?error=${encodeURIComponent(msg)}`);
  }
  redirect("/trailers");
}

export async function updateTrailerAction(formData: FormData): Promise<void> {
  try {
    const id = requiredString(formData.get("id"), "Trailer");
    const actor = getCurrentUser();
    if (!hasRole(actor, "fleet_manager")) {
      throw new ValidationError("Not authorized to manage trailers");
    }
    const patch: any = {
      unitNumber: requiredString(formData.get("unitNumber"), "Unit #", {
        max: 20
      }),
      vin: requiredString(formData.get("vin"), "VIN", { max: 30 }),
      trailerType: oneOf(formData.get("trailerType"), TYPES, "Type") as TrailerType,
      make: optionalString(formData.get("make")),
      year: optionalNumber(formData.get("year"), "Year", {
        min: 1980,
        max: 2100,
        integer: true
      }),
      plate: optionalString(formData.get("plate")),
      plateState: optionalString(formData.get("plateState")),
      status: oneOf(formData.get("status"), STATUSES, "Status"),
      lengthFeet: optionalNumber(formData.get("lengthFeet"), "Length", {
        min: 0,
        integer: true
      }),
      capacityLbs: optionalNumber(formData.get("capacityLbs"), "Capacity", {
        min: 0,
        integer: true
      }),
      lastInspection: optionalDate(formData.get("lastInspection")),
      nextInspectionDue: optionalDate(formData.get("nextInspectionDue")),
      notes: optionalString(formData.get("notes"))
    };
    await repo.update("trailers", id, patch);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Update failed";
    const id = String(formData.get("id") || "");
    redirect(`/trailers/${id}/edit?error=${encodeURIComponent(msg)}`);
  }
  const id = String(formData.get("id") || "");
  redirect(`/trailers/${id}`);
}

export async function deleteTrailerAction(id: string): Promise<void> {
  const actor = getCurrentUser();
  if (!hasRole(actor, "fleet_manager")) return;
  const inUse = db.loads.some((l) => l.trailerId === id);
  if (inUse) return;
  await repo.remove("trailers", id);
}
