"use client";

import { useFormStatus } from "react-dom";
import { Input, Select, Textarea } from "@/components/ui/field";
import { createTruckAction, updateTruckAction } from "./actions";
import type { Truck } from "@/lib/types";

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

export function TruckForm({
  truck,
  action,
  error
}: {
  truck?: Truck;
  action: "create" | "update";
  error?: string;
}) {
  const fn = action === "create" ? createTruckAction : updateTruckAction;
  return (
    <form action={fn} className="space-y-4">
      {error && (
        <div className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </div>
      )}
      {truck && <input type="hidden" name="id" value={truck.id} />}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input label="Unit #" name="unitNumber" defaultValue={truck?.unitNumber} required />
        <Input label="VIN" name="vin" defaultValue={truck?.vin} required />
        <Input label="Make" name="make" defaultValue={truck?.make} />
        <Input label="Model" name="model" defaultValue={truck?.model} />
        <Input label="Year" name="year" type="number" defaultValue={truck?.year} />
        <Input label="Mileage" name="mileage" type="number" defaultValue={truck?.mileage} />
        <Input label="Plate" name="plate" defaultValue={truck?.plate} />
        <Input label="Plate state" name="plateState" defaultValue={truck?.plateState} />
        <Select label="Status" name="status" defaultValue={truck?.status ?? "available"}>
          <option value="available">Available</option>
          <option value="in_use">In use</option>
          <option value="maintenance">Maintenance</option>
          <option value="out_of_service">Out of service</option>
        </Select>
        <div />
        <Input label="Last inspection" name="lastInspection" type="date" defaultValue={toDate(truck?.lastInspection)} />
        <Input label="Next inspection due" name="nextInspectionDue" type="date" defaultValue={toDate(truck?.nextInspectionDue)} />
        <Input label="Insurance expiry" name="insuranceExpiry" type="date" defaultValue={toDate(truck?.insuranceExpiry)} />
        <Input label="Registration expiry" name="registrationExpiry" type="date" defaultValue={toDate(truck?.registrationExpiry)} />
      </div>
      <Textarea label="Notes" name="notes" defaultValue={truck?.notes} />
      <div className="flex gap-2">
        <SubmitButton label={action === "create" ? "Create truck" : "Save changes"} />
        <a
          href="/trucks"
          className="h-10 rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-slate-700 hover:bg-surface-muted"
        >
          Cancel
        </a>
      </div>
    </form>
  );
}
