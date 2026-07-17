"use server";

import { redirect } from "next/navigation";
import { db, repo, nextId, saveDb } from "@/lib/db";
import { getCurrentUser, hasRole } from "@/lib/auth";
import {
  requiredString,
  optionalNumber,
  optionalDate,
  optionalId,
  oneOf,
  ValidationError
} from "@/lib/validation";
import type { TripStatus } from "@/lib/types";

const STATUSES: TripStatus[] = ["planned", "active", "completed", "cancelled"];

export async function createTripAction(formData: FormData): Promise<void> {
  try {
    const actor = getCurrentUser();
    if (!hasRole(actor, "dispatcher")) {
      throw new ValidationError("Not authorized to manage trips");
    }
    const loadId = requiredString(formData.get("loadId"), "Load");
    const load = db.loads.find((l) => l.id === loadId);
    if (!load) throw new ValidationError("Load not found");
    const trip = {
      id: nextId("trp"),
      companyId: actor!.companyId,
      loadId,
      driverId: load.driverId ?? optionalId(formData.get("driverId")) ?? "",
      truckId: load.truckId ?? optionalId(formData.get("truckId")) ?? "",
      trailerId: load.trailerId ?? optionalId(formData.get("trailerId")),
      status: oneOf(formData.get("status"), STATUSES, "Status") as TripStatus,
      plannedDeparture: optionalDate(formData.get("plannedDeparture")),
      actualDeparture: optionalDate(formData.get("actualDeparture")),
      plannedArrival: optionalDate(formData.get("plannedArrival")),
      actualArrival: optionalDate(formData.get("actualArrival")),
      startOdometer: optionalNumber(formData.get("startOdometer"), "Start ODO", {
        min: 0,
        integer: true
      }),
      endOdometer: optionalNumber(formData.get("endOdometer"), "End ODO", {
        min: 0,
        integer: true
      }),
      fuelCost: optionalNumber(formData.get("fuelCost"), "Fuel", { min: 0 }),
      tolls: optionalNumber(formData.get("tolls"), "Tolls", { min: 0 }),
      notes: undefined,
      createdAt: new Date().toISOString()
    };
    await repo.create("trips", trip as any);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Create failed";
    redirect(`/trips/new?error=${encodeURIComponent(msg)}`);
  }
  redirect("/trips");
}

export async function updateTripAction(formData: FormData): Promise<void> {
  try {
    const id = requiredString(formData.get("id"), "Trip");
    const actor = getCurrentUser();
    if (!hasRole(actor, "dispatcher")) {
      throw new ValidationError("Not authorized to manage trips");
    }
    const patch: any = {
      status: oneOf(formData.get("status"), STATUSES, "Status") as TripStatus,
      plannedDeparture: optionalDate(formData.get("plannedDeparture")),
      actualDeparture: optionalDate(formData.get("actualDeparture")),
      plannedArrival: optionalDate(formData.get("plannedArrival")),
      actualArrival: optionalDate(formData.get("actualArrival")),
      startOdometer: optionalNumber(formData.get("startOdometer"), "Start ODO", {
        min: 0,
        integer: true
      }),
      endOdometer: optionalNumber(formData.get("endOdometer"), "End ODO", {
        min: 0,
        integer: true
      }),
      fuelCost: optionalNumber(formData.get("fuelCost"), "Fuel", { min: 0 }),
      tolls: optionalNumber(formData.get("tolls"), "Tolls", { min: 0 })
    };
    await repo.update("trips", id, patch);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Update failed";
    const id = String(formData.get("id") || "");
    redirect(`/trips/${id}/edit?error=${encodeURIComponent(msg)}`);
  }
  const id = String(formData.get("id") || "");
  redirect(`/trips/${id}`);
}

export async function setTripStatusAction(formData: FormData): Promise<void> {
  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "");
  const actor = getCurrentUser();
  if (!hasRole(actor, "dispatcher")) return;
  if (!STATUSES.includes(status as TripStatus)) return;
  await repo.update("trips", id, { status: status as TripStatus });
}

export async function deleteTripAction(id: string): Promise<void> {
  const actor = getCurrentUser();
  if (!hasRole(actor, "dispatcher")) return;
  await repo.remove("trips", id);
}