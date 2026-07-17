"use client";

import { useFormStatus } from "react-dom";
import { Input, Select } from "@/components/ui/field";
import { createSettlementAction, updateSettlementAction } from "./actions";
import type { Settlement } from "@/lib/types";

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

const STATUSES = [
  { value: "draft", label: "Draft" },
  { value: "pending", label: "Pending" },
  { value: "paid", label: "Paid" }
];

export function SettlementForm({
  settlement,
  error
}: {
  settlement?: Settlement;
  error?: string;
}) {
  const action = settlement ? updateSettlementAction : createSettlementAction;
  const label = settlement ? "Save changes" : "Create settlement";

  return (
    <form action={action} className="space-y-4">
      {error && (
        <div className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </div>
      )}
      {settlement && <input type="hidden" name="id" value={settlement.id} />}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Driver ID"
          name="driverId"
          defaultValue={settlement?.driverId}
          required
        />
        <Select
          label="Status"
          name="status"
          defaultValue={settlement?.status ?? "draft"}
        >
          {STATUSES.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </Select>
        <Input
          label="Period start"
          name="periodStart"
          type="date"
          defaultValue={settlement?.periodStart?.slice(0, 10)}
          required
        />
        <Input
          label="Period end"
          name="periodEnd"
          type="date"
          defaultValue={settlement?.periodEnd?.slice(0, 10)}
          required
        />
        <Input
          label="Paid date (optional)"
          name="paidDate"
          type="date"
          defaultValue={settlement?.paidDate?.slice(0, 10)}
        />
      </div>
      <div className="flex gap-2">
        <SubmitButton label={label} />
        <a
          href="/settlements"
          className="h-10 rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-slate-700 hover:bg-surface-muted"
        >
          Cancel
        </a>
      </div>
    </form>
  );
}