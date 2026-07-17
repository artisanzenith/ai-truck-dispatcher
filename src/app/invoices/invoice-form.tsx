"use client";

import { useFormStatus } from "react-dom";
import { Input, Select } from "@/components/ui/field";
import { createInvoiceAction, updateInvoiceAction } from "./actions";
import type { Invoice } from "@/lib/types";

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
  { value: "sent", label: "Sent" },
  { value: "paid", label: "Paid" },
  { value: "overdue", label: "Overdue" },
  { value: "void", label: "Void" }
];

export function InvoiceForm({
  invoice,
  error
}: {
  invoice?: Invoice;
  error?: string;
}) {
  const action = invoice ? updateInvoiceAction : createInvoiceAction;
  const label = invoice ? "Save changes" : "Create invoice";

  return (
    <form action={action} className="space-y-4">
      {error && (
        <div className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </div>
      )}
      {invoice && <input type="hidden" name="id" value={invoice.id} />}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Invoice number"
          name="invoiceNumber"
          defaultValue={invoice?.invoiceNumber}
          required
        />
        <Input
          label="Customer ID"
          name="customerId"
          defaultValue={invoice?.customerId}
          required
        />
        <Select
          label="Status"
          name="status"
          defaultValue={invoice?.status ?? "draft"}
        >
          {STATUSES.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </Select>
        <Input
          label="Amount"
          name="amount"
          type="number"
          step="0.01"
          defaultValue={invoice?.amount}
          required
        />
        <Input
          label="Issue date"
          name="issueDate"
          type="date"
          defaultValue={invoice?.issueDate?.slice(0, 10)}
          required
        />
        <Input
          label="Due date"
          name="dueDate"
          type="date"
          defaultValue={invoice?.dueDate?.slice(0, 10)}
          required
        />
        <Input
          label="Paid date (optional)"
          name="paidDate"
          type="date"
          defaultValue={invoice?.paidDate?.slice(0, 10)}
        />
        <Input
          label="Notes (optional)"
          name="notes"
          defaultValue={invoice?.notes}
        />
      </div>
      <div className="flex gap-2">
        <SubmitButton label={label} />
        <a
          href="/invoices"
          className="h-10 rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-slate-700 hover:bg-surface-muted"
        >
          Cancel
        </a>
      </div>
    </form>
  );
}