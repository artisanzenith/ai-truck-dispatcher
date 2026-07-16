"use client";

import { useFormStatus } from "react-dom";
import { Input, Select, Textarea } from "@/components/ui/field";
import {
  createLoadAction,
  updateLoadAction
} from "./actions";
import type { Load, Driver, Truck, Trailer, Broker, Customer, LoadStop } from "@/lib/types";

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

export function LoadForm({
  load,
  action,
  drivers,
  trucks,
  trailers,
  brokers,
  customers,
  error
}: {
  load?: Load;
  action: "create" | "update";
  drivers: Pick<Driver, "id" | "firstName" | "lastName">[];
  trucks: Pick<Truck, "id" | "unitNumber">[];
  trailers: Pick<Trailer, "id" | "unitNumber">[];
  brokers: Pick<Broker, "id" | "name">[];
  customers: Pick<Customer, "id" | "name">[];
  error?: string;
}) {
  const fn = action === "create" ? createLoadAction : updateLoadAction;
  const opt = (v?: string) => (v ? v : "");

  return (
    <form action={fn} className="space-y-5">
      {error && (
        <div className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </div>
      )}
      {load && <input type="hidden" name="id" value={load.id} />}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input label="Reference #" name="referenceNumber" defaultValue={load?.referenceNumber} required />
        <Select label="Status" name="status" defaultValue={load?.status ?? "draft"}>
          <option value="draft">Draft</option>
          <option value="assigned">Assigned</option>
          <option value="picked_up">Picked Up</option>
          <option value="in_transit">In Transit</option>
          <option value="delivered">Delivered</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </Select>
        <Input label="Commodity" name="commodity" defaultValue={load?.commodity} required />
        <Select label="Equipment" name="equipment" defaultValue={load?.equipment ?? "dry_van"}>
          <option value="dry_van">Dry Van</option>
          <option value="reefer">Reefer</option>
          <option value="flatbed">Flatbed</option>
          <option value="step_deck">Step Deck</option>
          <option value="tanker">Tanker</option>
          <option value="lowboy">Lowboy</option>
        </Select>
        <Input label="Rate ($)" name="rate" type="number" defaultValue={load?.rate} />
        <Input label="Miles" name="miles" type="number" defaultValue={load?.miles} />
        <Input label="Weight (lbs)" name="weightLbs" type="number" defaultValue={load?.weightLbs} />
        <Input label="Rate Con #" name="rateConfirmationNumber" defaultValue={load?.rateConfirmationNumber} />
        <Input label="Pickup date" name="pickupDate" type="date" defaultValue={toDate(load?.pickupDate)} />
        <Input label="Delivery date" name="deliveryDate" type="date" defaultValue={toDate(load?.deliveryDate)} />
        <Select label="Broker" name="brokerId" defaultValue={opt(load?.brokerId)}>
          <option value="">— None —</option>
          {brokers.map((b) => (
            <option key={b.id} value={b.id}>{b.name}</option>
          ))}
        </Select>
        <Select label="Customer" name="customerId" defaultValue={opt(load?.customerId)}>
          <option value="">— None —</option>
          {customers.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </Select>
        <Select label="Driver" name="driverId" defaultValue={opt(load?.driverId)}>
          <option value="">— Unassigned —</option>
          {drivers.map((d) => (
            <option key={d.id} value={d.id}>{d.firstName} {d.lastName}</option>
          ))}
        </Select>
        <Select label="Truck" name="truckId" defaultValue={opt(load?.truckId)}>
          <option value="">— Unassigned —</option>
          {trucks.map((t) => (
            <option key={t.id} value={t.id}>{t.unitNumber}</option>
          ))}
        </Select>
        <Select label="Trailer" name="trailerId" defaultValue={opt(load?.trailerId)}>
          <option value="">— None —</option>
          {trailers.map((t) => (
            <option key={t.id} value={t.id}>{t.unitNumber}</option>
          ))}
        </Select>
        <div />
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-slate-700">Stops</p>
        <div className="space-y-3 rounded-lg border border-surface-border p-3">
          {(load?.stops?.length ? load.stops : [{ sequence: 1 } as LoadStop]).map(
            (stop, i) => (
              <div key={i} className="grid grid-cols-1 gap-2 sm:grid-cols-6">
                <Select label="Type" name="stop_type" defaultValue={stop?.type ?? "pickup"}>
                  <option value="pickup">Pickup</option>
                  <option value="dropoff">Dropoff</option>
                </Select>
                <Select label="Party" name="stop_customer" defaultValue={opt(stop?.customerId)}>
                  <option value="">—</option>
                  {customers.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </Select>
                <Input label="Address" name="stop_address" defaultValue={stop?.address} />
                <Input label="City" name="stop_city" defaultValue={stop?.city} />
                <Input label="State" name="stop_state" defaultValue={stop?.state} />
                <Input label="ZIP" name="stop_zip" defaultValue={stop?.zip} />
              </div>
            )
          )}
        </div>
        <p className="mt-1 text-xs text-slate-400">
          Repeat stop rows appear only after saving. Add the common stops above.
        </p>
      </div>

      <Textarea label="Notes" name="notes" defaultValue={load?.notes} />

      <div className="flex gap-2">
        <SubmitButton label={action === "create" ? "Create load" : "Save changes"} />
        <a
          href="/loads"
          className="h-10 rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-slate-700 hover:bg-surface-muted"
        >
          Cancel
        </a>
      </div>
    </form>
  );
}
