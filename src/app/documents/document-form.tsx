"use client";

import { useFormStatus } from "react-dom";
import { Input, Select } from "@/components/ui/field";
import { uploadDocumentAction, updateDocumentAction } from "./actions";
import type { DocumentType, DocumentRecord } from "@/lib/types";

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

const TYPES: DocumentType[] = [
  "rate_confirmation",
  "bol",
  "pod",
  "insurance",
  "permit",
  "invoice",
  "other"
];

export function DocumentForm({
  document,
  error
}: {
  document?: DocumentRecord;
  error?: string;
}) {
  const action = document ? updateDocumentAction : uploadDocumentAction;
  const label = document ? "Save changes" : "Upload";

  return (
    <form action={action} className="space-y-4">
      {error && (
        <div className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </div>
      )}
      {document && <input type="hidden" name="id" value={document.id} />}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="File name"
          name="name"
          defaultValue={document?.name}
          required
        />
        <Select
          label="Document type"
          name="type"
          defaultValue={document?.type ?? "bol"}
        >
          {TYPES.map((t) => (
            <option key={t} value={t}>
              {t
                .split("_")
                .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                .join(" ")}
            </option>
          ))}
        </Select>
        <Select
          label="Entity type"
          name="entityType"
          defaultValue={document?.entityType ?? "load"}
        >
          <option value="load">Load</option>
          <option value="driver">Driver</option>
          <option value="truck">Truck</option>
          <option value="trailer">Trailer</option>
          <option value="company">Company</option>
          <option value="customer">Customer</option>
          <option value="broker">Broker</option>
        </Select>
        <Input
          label="Entity ID"
          name="entityId"
          defaultValue={document?.entityId}
          required
        />
        <Input
          label="Notes (optional)"
          name="notes"
          defaultValue={document?.notes}
        />
        {!document && (
          <label className="block sm:col-span-2">
            <span className="mb-1 block text-sm font-medium text-slate-700">File</span>
            <input
              type="file"
              name="file"
              required
              className="mt-1 block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-medium file:bg-brand-50 file:text-white hover:file:bg-brand-600"
            />
          </label>
        )}
      </div>
      <div className="flex gap-2">
        <SubmitButton label={label} />
        <a
          href="/documents"
          className="h-10 rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-slate-700 hover:bg-surface-muted"
        >
          Cancel
        </a>
      </div>
    </form>
  );
}