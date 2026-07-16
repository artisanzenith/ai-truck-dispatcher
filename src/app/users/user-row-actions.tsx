"use client";

import { useFormStatus } from "react-dom";
import { Pencil, Trash2, Power } from "lucide-react";
import { deleteUserAction, toggleUserActiveAction } from "./actions";

function IconButton({
  children,
  label,
  formAction
}: {
  children: React.ReactNode;
  label: string;
  formAction: (fd: FormData) => void;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      formAction={formAction}
      disabled={pending}
      aria-label={label}
      title={label}
      className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-surface-muted disabled:opacity-50"
    >
      {children}
    </button>
  );
}

export function UserRowActions({
  id,
  canManage
}: {
  id: string;
  canManage: boolean;
}) {
  if (!canManage) return null;
  return (
    <div className="flex items-center gap-1">
      <form>
        <IconButton label="Toggle active" formAction={toggleUserActiveAction.bind(null, id)}>
          <Power className="h-4 w-4" />
        </IconButton>
      </form>
      <a
        href={`/users/${id}/edit`}
        className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-surface-muted"
        aria-label="Edit"
        title="Edit"
      >
        <Pencil className="h-4 w-4" />
      </a>
      <form>
        <IconButton label="Delete" formAction={deleteUserAction.bind(null, id)}>
          <Trash2 className="h-4 w-4 text-rose-500" />
        </IconButton>
      </form>
    </div>
  );
}
