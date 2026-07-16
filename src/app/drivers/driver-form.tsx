"use client";

import { useFormStatus } from "react-dom";
import { Input, Select, Textarea } from "@/components/ui/field";
import { createDriverAction, updateDriverAction } from "./actions";
import type { Driver } from "@/lib/types";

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

export function DriverForm({
  driver,
  action,
  error
}: {
  driver?: Driver;
  action: "create" | "update";
  error?: string;
}) {
  const fn = action === "create" ? createDriverAction : updateDriverAction;
  const toDate = (iso?: string) => (iso ? iso.slice(0, 10) : "");
  return (
    <form action={fn} className="space-y-4">
      {error && (
        <div className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </div>
      )}
      {driver && <input type="hidden" name="id" value={driver.id} />}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input label="First name" name="firstName" defaultValue={driver?.firstName} required />
        <Input label="Last name" name="lastName" defaultValue={driver?.lastName} required />
        <Input label="Email" name="email" type="email" defaultValue={driver?.email} />
        <Input label="Phone" name="phone" defaultValue={driver?.phone} />
        <Input label="License #" name="licenseNumber" defaultValue={driver?.licenseNumber} required />
        <Input label="License state" name="licenseState" defaultValue={driver?.licenseState} required />
        <Select label="Class" name="licenseClass" defaultValue={driver?.licenseClass ?? "A"}>
          <option value="A">A</option>
          <option value="B">B</option>
          <option value="C">C</option>
        </Select>
        <Select label="Status" name="status" defaultValue={driver?.status ?? "available"}>
          <option value="available">Available</option>
          <option value="on_duty">On duty</option>
          <option value="off_duty">Off duty</option>
          <option value="inactive">Inactive</option>
        </Select>
        <Input label="CDL expiry" name="cdlExpiry" type="date" defaultValue={toDate(driver?.cdlExpiry)} />
        <Input label="Hire date" name="hireDate" type="date" defaultValue={toDate(driver?.hireDate)} />
        <Input label="Pay / mile ($)" name="payRatePerMile" type="number" step="0.01" defaultValue={driver?.payRatePerMile} />
        <Input label="Home address" name="homeAddress" defaultValue={driver?.homeAddress} />
        <Input label="Emergency contact" name="emergencyContactName" defaultValue={driver?.emergencyContactName} />
        <Input label="Emergency phone" name="emergencyContactPhone" defaultValue={driver?.emergencyContactPhone} />
      </div>
      <Textarea label="Notes" name="notes" defaultValue={driver?.notes} />
      <div className="flex gap-2">
        <SubmitButton label={action === "create" ? "Create driver" : "Save changes"} />
        <a
          href="/drivers"
          className="h-10 rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-slate-700 hover:bg-surface-muted"
        >
          Cancel
        </a>
      </div>
    </form>
  );
}
