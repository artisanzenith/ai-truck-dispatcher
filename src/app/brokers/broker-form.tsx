"use client";

import { useFormStatus } from "react-dom";
import { Input, Textarea } from "@/components/ui/field";
import { createBrokerAction, updateBrokerAction } from "./actions";
import type { Broker } from "@/lib/types";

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

export function BrokerForm({
  broker,
  action,
  error
}: {
  broker?: Broker;
  action: "create" | "update";
  error?: string;
}) {
  const fn = action === "create" ? createBrokerAction : updateBrokerAction;
  return (
    <form action={fn} className="space-y-4">
      {error && (
        <div className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </div>
      )}
      {broker && <input type="hidden" name="id" value={broker.id} />}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input label="Name" name="name" defaultValue={broker?.name} required />
        <Input label="MC Number" name="mcNumber" defaultValue={broker?.mcNumber} />
        <Input label="Primary contact" name="primaryContact" defaultValue={broker?.primaryContact} />
        <Input label="Email" name="email" type="email" defaultValue={broker?.email} />
        <Input label="Phone" name="phone" defaultValue={broker?.phone} />
        <Input label="Factoring company" name="factoringCompany" defaultValue={broker?.factoringCompany} />
        <Input label="Credit limit ($)" name="creditLimit" type="number" defaultValue={broker?.creditLimit} />
        <Input label="Rating (0-5)" name="rating" type="number" step="0.1" defaultValue={broker?.rating} />
      </div>
      <Textarea label="Notes" name="notes" defaultValue={broker?.notes} />
      <div className="flex gap-2">
        <SubmitButton label={action === "create" ? "Create broker" : "Save changes"} />
        <a
          href="/brokers"
          className="h-10 rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-slate-700 hover:bg-surface-muted"
        >
          Cancel
        </a>
      </div>
    </form>
  );
}
