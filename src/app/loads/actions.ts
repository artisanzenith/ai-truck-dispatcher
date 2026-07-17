"use server";

import { redirect } from "next/navigation";
import { db, repo, nextId, saveDb } from "@/lib/db";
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
import type { LoadStatus, LoadStop, TrailerType } from "@/lib/types";

const STATUSES: LoadStatus[] = [
  "draft",
  "assigned",
  "picked_up",
  "in_transit",
  "delivered",
  "completed",
  "cancelled"
];
const EQUIPMENT: TrailerType[] = [
  "dry_van",
  "reefer",
  "flatbed",
  "step_deck",
  "tanker",
  "lowboy"
];

function parseStops(formData: FormData): LoadStop[] {
  const types = formData.getAll("stop_type") as string[];
  const customers = formData.getAll("stop_customer") as string[];
  const addresses = formData.getAll("stop_address") as string[];
  const cities = formData.getAll("stop_city") as string[];
  const states = formData.getAll("stop_state") as string[];
  const zips = formData.getAll("stop_zip") as string[];
  const appts = formData.getAll("stop_appointment") as string[];
  const stops: LoadStop[] = [];
  for (let i = 0; i < types.length; i++) {
    if (!types[i]) continue;
    const customerId = customers[i];
    if (!customerId) continue;
    stops.push({
      id: nextId("stp"),
      sequence: i + 1,
      type: (types[i] === "dropoff" ? "dropoff" : "pickup") as
        | "pickup"
        | "dropoff",
      customerId,
      address: addresses[i] || "",
      city: cities[i] || "",
      state: states[i] || "",
      zip: zips[i] || "",
      appointmentTime: optionalDate(appts[i])
    });
  }
  return stops;
}

export async function createLoadAction(formData: FormData): Promise<void> {
  try {
    const actor = getCurrentUser();
    if (!hasRole(actor, "dispatcher")) {
      throw new ValidationError("Not authorized to manage loads");
    }
    const load = {
      id: nextId("lod"),
      companyId: actor!.companyId,
      referenceNumber: requiredString(formData.get("referenceNumber"), "Reference #", {
        max: 40
      }),
      brokerId: optionalId(formData.get("brokerId")),
      customerId: optionalId(formData.get("customerId")),
      status: oneOf(formData.get("status"), STATUSES, "Status") as LoadStatus,
      commodity: requiredString(formData.get("commodity"), "Commodity", {
        max: 160
      }),
      weightLbs: optionalNumber(formData.get("weightLbs"), "Weight", { min: 0 }),
      equipment: oneOf(formData.get("equipment"), EQUIPMENT, "Equipment") as TrailerType,
      rate: optionalNumber(formData.get("rate"), "Rate", { min: 0 }) ?? 0,
      miles: optionalNumber(formData.get("miles"), "Miles", { min: 0, integer: true }),
      pickupDate: optionalDate(formData.get("pickupDate")),
      deliveryDate: optionalDate(formData.get("deliveryDate")),
      driverId: optionalId(formData.get("driverId")),
      truckId: optionalId(formData.get("truckId")),
      trailerId: optionalId(formData.get("trailerId")),
      rateConfirmationNumber: optionalString(formData.get("rateConfirmationNumber")),
      notes: optionalString(formData.get("notes")),
      stops: parseStops(formData),
      createdAt: new Date().toISOString()
    };
    await repo.create("loads", load as any);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Create failed";
    redirect(`/loads/new?error=${encodeURIComponent(msg)}`);
  }
  redirect("/loads");
}

export async function updateLoadAction(formData: FormData): Promise<void> {
  try {
    const id = requiredString(formData.get("id"), "Load");
    const actor = getCurrentUser();
    if (!hasRole(actor, "dispatcher")) {
      throw new ValidationError("Not authorized to manage loads");
    }
    const patch: any = {
      referenceNumber: requiredString(formData.get("referenceNumber"), "Reference #", {
        max: 40
      }),
      brokerId: optionalId(formData.get("brokerId")),
      customerId: optionalId(formData.get("customerId")),
      status: oneOf(formData.get("status"), STATUSES, "Status") as LoadStatus,
      commodity: requiredString(formData.get("commodity"), "Commodity", {
        max: 160
      }),
      weightLbs: optionalNumber(formData.get("weightLbs"), "Weight", { min: 0 }),
      equipment: oneOf(formData.get("equipment"), EQUIPMENT, "Equipment") as TrailerType,
      rate: optionalNumber(formData.get("rate"), "Rate", { min: 0 }) ?? 0,
      miles: optionalNumber(formData.get("miles"), "Miles", { min: 0, integer: true }),
      pickupDate: optionalDate(formData.get("pickupDate")),
      deliveryDate: optionalDate(formData.get("deliveryDate")),
      driverId: optionalId(formData.get("driverId")),
      truckId: optionalId(formData.get("truckId")),
      trailerId: optionalId(formData.get("trailerId")),
      rateConfirmationNumber: optionalString(formData.get("rateConfirmationNumber")),
      notes: optionalString(formData.get("notes")),
      stops: parseStops(formData)
    };
    await repo.update("loads", id, patch);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Update failed";
    const id = String(formData.get("id") || "");
    redirect(`/loads/${id}/edit?error=${encodeURIComponent(msg)}`);
  }
  const id = String(formData.get("id") || "");
  redirect(`/loads/${id}`);
}

export async function assignLoadAction(formData: FormData): Promise<void> {
  const id = String(formData.get("id") || "");
  const actor = getCurrentUser();
  if (!hasRole(actor, "dispatcher")) return;
  const patch: any = {
    driverId: optionalId(formData.get("driverId")),
    truckId: optionalId(formData.get("truckId")),
    trailerId: optionalId(formData.get("trailerId"))
  };
  const load = db.loads.find((l) => l.id === id);
  if (load && load.status === "draft" && patch.driverId && patch.truckId) {
    patch.status = "assigned";
  }
  await repo.update("loads", id, patch);
}

export async function setLoadStatusAction(formData: FormData): Promise<void> {
  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "");
  const actor = getCurrentUser();
  if (!hasRole(actor, "dispatcher")) return;
  if (!STATUSES.includes(status as LoadStatus)) return;
  await repo.update("loads", id, { status: status as LoadStatus });
}

export async function deleteLoadAction(id: string): Promise<void> {
  const actor = getCurrentUser();
  if (!hasRole(actor, "dispatcher")) return;
  const load = db.loads.find((l) => l.id === id);
  if (load && ["completed", "paid"].includes(load.status)) return;
  await repo.remove("loads", id);
}

export async function moveLoadAction(formData: FormData): Promise<void> {
  const id = String(formData.get("id") || "");
  const dir = Number(formData.get("dir") || "0");
  const actor = getCurrentUser();
  if (!hasRole(actor, "dispatcher")) return;
  const load = db.loads.find((l) => l.id === id);
  if (!load) return;
  const idx = STATUSES.indexOf(load.status);
  const nextIdx = Math.min(
    STATUSES.length - 1,
    Math.max(0, idx + dir)
  );
  const next = STATUSES[nextIdx];
  if (next === load.status) return;
  await repo.update("loads", id, { status: next });
  if (next === "delivered") {
    db.notifications.push({
      id: nextId("ntf"),
      companyId: load.companyId,
      type: "delivery_due",
      title: "Load delivered",
      message: `${load.referenceNumber} marked delivered. Generate the invoice when ready.`,
      read: false,
      createdAt: new Date().toISOString()
    });
    saveDb();
  }
}
