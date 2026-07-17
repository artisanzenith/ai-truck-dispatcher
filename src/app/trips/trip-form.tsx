"use client";

import { useFormStatus } from "react-dom";
import { Input, Select } from "@/components/ui/field";
import { createTripAction, updateTripAction } from "./actions";
import type { Trip, Load, Driver, Truck, Trailer } from "@/lib/types";

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="h-10 rounded-lg bg-brand-600 px-4 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-50"
    >
      {pending ? "Saving…" : label}
    </button>
  );
}

const toDate = (iso?: string) => (iso ? iso.slice(0, 10) : "");

export function TripForm({
  trip,
  action,
  error,
  loads,
  drivers,
  trucks,
  trailers
}: {
  trip?: Trip;
  action: "create" | "update";
  error?: string;
  loads: Pick<Load, "id" | "referenceNumber">[];
  drivers: Pick<Driver, "id" | "firstName" | "lastName">[];
  trucks: Pick<Truck, "id" | "unitNumber">[];
  trailers: Pick<Trailer, "id" | "unitNumber">[];
}) {
  const fn = action === "create" ? createTripAction : updateTripAction;
  return (
    <form action={fn} className="space-y-4">
      {error && (
        <div className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </div>
      )}
      {trip && <input type="hidden" name="id" value={trip.id} />}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select label="Load" name="loadId" defaultValue={trip?.loadId ?? ""}>
          <option value="">— Select Load —</option>
          {loads.map((l) => (
            <option key={l.id} value={l.id}>{l.referenceNumber}</option>
          ))}
        </Select>
        <Select label="Driver" name="driverId" defaultValue={trip?.driverId ?? ""}>
          <option value="">— Unassigned —</option>
          {drivers.map((d) => (
            <option key={d.id} value={d.id}>{d.firstName} {d.lastName}</option>
          ))}
        </Select>
        <Select label="Truck" name="truckId" defaultValue={trip?.truckId ?? ""}>
          <option value="">— Unassigned —</option>
          {trucks.map((t) => (
            <option key={t.id} value={t.id}>{t.unitNumber}</option>
          ))}
        </Select>
        <Select label="Trailer" name="trailerId" defaultValue={trip?.trailerId ?? ""}>
          <option value="">— None —</option>
          {trailers.map((t) => (
            <option key={t.id} value={t.id}>{t.unitNumber}</option>
          ))}
        </Select>
        <Select label="Status" name="status" defaultValue={trip?.status ?? "planned"}>
          <option value="planned">Planned</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </Select>
        <Input label="Planned Departure" name="plannedDeparture" type="date" defaultValue={toDate(trip?.plannedDeparture)} />
        <Input label="Actual Departure" name="actualDeparture" type="date" defaultValue={toDate(trip?.actualDeparture)} />
        <Input label="Planned Arrival" name="plannedArrival" type="date" defaultValue={toDate(trip?.plannedArrival)} />
        <Input label="Actual Arrival" name="actualArrival" type="date" defaultValue={toDate(trip?.actualArrival)} />
        <Input label="Start Odometer" name="startOdometer" type="number" defaultValue={trip?.startOdometer} />
        <Input label="End Odometer" name="endOdometer" type="number" defaultValue={trip?.endOdometer} />
        <Input label="Fuel Cost ($)" name="fuelCost" type="number" step="0.01" defaultValue={trip?.fuelCost} />
        <Input label="Tolls ($)" name="tolls" type="number" step="0.01" defaultValue={trip?.tolls} />
      </div>
      <div className="flex gap-2">
        <SubmitButton label={action === "create" ? "Create trip" : "Save changes"} />
        <a
          href="/trips"
          className="h-10 rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-slate-700 hover:bg-surface-muted"
        >
          Cancel
        </a>
      </div>
    </form>
  );
}