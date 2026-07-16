"use client";

import { useFormStatus } from "react-dom";
import { Input, Select, Textarea } from "@/components/ui/field";
import { createTrailerAction, updateTrailerAction } from "./actions";
import type { Trailer } from "@/lib/types";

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

export function TrailerForm({
  trailer,
  action,
  error
}: {
  trailer?: Trailer;
  action: "create" | "update";
  error?: string;
}) {
  const fn = action === "create" ? createTrailerAction : updateTrailerAction;
  return (
    <form action={fn} className="space-y-4">
      {error && (
        <div className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </div>
      )}
      {trailer && <input type="hidden" name="id" value={trailer.id} />}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input label="Unit #" name="unitNumber" defaultValue={trailer?.unitNumber} required />
        <Input label="VIN" name="vin" defaultValue={trailer?.vin} required />
        <Select label="Type" name="trailerType" defaultValue={trailer?.trailerType ?? "dry_van"}>
          <option value="dry_van">Dry Van</option>
          <option value="reefer">Reefer</option>
          <option value="flatbed">Flatbed</option>
          <option value="step_deck">Step Deck</option>
          <option value="tanker">Tanker</option>
          <option value="lowboy">Lowboy</option>
        </Select>
        <Select label="Status" name="status" defaultValue={trailer?.status ?? "available"}>
          <option value="available">Available</option>
          <option value="in_use">In use</option>
          <option value="maintenance">Maintenance</option>
          <option value="out_of_service">Out of service</option>
        </Select>
        <Input label="Make" name="make" defaultValue={trailer?.make} />
        <Input label="Year" name="year" type="number" defaultValue={trailer?.year} />
        <Input label="Plate" name="plate" defaultValue={trailer?.plate} />
        <Input label="Plate state" name="plateState" defaultValue={trailer?.plateState} />
        <Input label="Length (ft)" name="lengthFeet" type="number" defaultValue={trailer?.lengthFeet} />
        <Input label="Capacity (lbs)" name="capacityLbs" type="number" defaultValue={trailer?.capacityLbs} />
        <Input label="Last inspection" name="lastInspection" type="date" defaultValue={toDate(trailer?.lastInspection)} />
        <Input label="Next inspection due" name="nextInspectionDue" type="date" defaultValue={toDate(trailer?.nextInspectionDue)} />
      </div>
      <Textarea label="Notes" name="notes" defaultValue={trailer?.notes} />
      <div className="flex gap-2">
        <SubmitButton label={action === "create" ? "Create trailer" : "Save changes"} />
        <a
          href="/trailers"
          className="h-10 rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-slate-700 hover:bg-surface-muted"
        >
          Cancel
        </a>
      </div>
    </form>
  );
}
