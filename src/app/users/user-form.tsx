"use client";

import { useFormStatus } from "react-dom";
import { Input, Select } from "@/components/ui/field";
import { createUserAction, updateUserAction } from "./actions";
import type { User } from "@/lib/types";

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

const ROLES: { value: User["role"]; label: string }[] = [
  { value: "super_admin", label: "Super Admin" },
  { value: "company_admin", label: "Company Admin" },
  { value: "dispatcher", label: "Dispatcher" },
  { value: "fleet_manager", label: "Fleet Manager" },
  { value: "driver", label: "Driver" }
];

export function UserForm({
  user,
  action,
  error
}: {
  user?: User;
  action: "create" | "update";
  error?: string;
}) {
  const fn = action === "create" ? createUserAction : updateUserAction;
  return (
    <form action={fn} className="space-y-4">
      {error && (
        <div className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </div>
      )}
      {user && <input type="hidden" name="id" value={user.id} />}
      <Input label="Full name" name="name" defaultValue={user?.name} required />
      <Input
        label="Email"
        name="email"
        type="email"
        defaultValue={user?.email}
        required
      />
      <Input label="Phone" name="phone" defaultValue={user?.phone} />
      <Select label="Role" name="role" defaultValue={user?.role ?? "dispatcher"}>
        {ROLES.map((r) => (
          <option key={r.value} value={r.value}>
            {r.label}
          </option>
        ))}
      </Select>
      <Input
        label={
          action === "create"
            ? "Password (min 8 chars)"
            : "New password (leave blank to keep)"
        }
        name="password"
        type="password"
        required={action === "create"}
        minLength={8}
      />
      {action === "update" && (
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            name="active"
            defaultChecked={user?.active}
            className="h-4 w-4 rounded border-surface-border"
          />
          Active
        </label>
      )}
      <div className="flex gap-2">
        <SubmitButton
          label={action === "create" ? "Create user" : "Save changes"}
        />
        <a
          href="/users"
          className="h-10 rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-slate-700 hover:bg-surface-muted"
        >
          Cancel
        </a>
      </div>
    </form>
  );
}
