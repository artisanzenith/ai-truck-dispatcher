"use client";

import { useFormStatus } from "react-dom";
import { Input, Select, Textarea } from "@/components/ui/field";
import { createCustomerAction, updateCustomerAction } from "./actions";
import type { Customer } from "@/lib/types";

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

export function CustomerForm({
  customer,
  action,
  error
}: {
  customer?: Customer;
  action: "create" | "update";
  error?: string;
}) {
  const fn = action === "create" ? createCustomerAction : updateCustomerAction;
  return (
    <form action={fn} className="space-y-4">
      {error && (
        <div className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </div>
      )}
      {customer && <input type="hidden" name="id" value={customer.id} />}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input label="Name" name="name" defaultValue={customer?.name} required />
        <Select label="Type" name="partyType" defaultValue={customer?.partyType ?? "shipper"}>
          <option value="shipper">Shipper</option>
          <option value="receiver">Receiver</option>
          <option value="customer">Customer</option>
        </Select>
        <Input label="Contact name" name="contactName" defaultValue={customer?.contactName} />
        <Input label="Email" name="email" type="email" defaultValue={customer?.email} />
        <Input label="Phone" name="phone" defaultValue={customer?.phone} />
        <Input label="Address" name="address" defaultValue={customer?.address} />
        <Input label="City" name="city" defaultValue={customer?.city} />
        <Input label="State" name="state" defaultValue={customer?.state} />
        <Input label="ZIP" name="zip" defaultValue={customer?.zip} />
      </div>
      <Textarea label="Notes" name="notes" defaultValue={customer?.notes} />
      <div className="flex gap-2">
        <SubmitButton label={action === "create" ? "Create party" : "Save changes"} />
        <a
          href="/customers"
          className="h-10 rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-slate-700 hover:bg-surface-muted"
        >
          Cancel
        </a>
      </div>
    </form>
  );
}
