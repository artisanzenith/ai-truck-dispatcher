import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export function ModuleShell({
  title,
  description,
  actionHref,
  actionLabel,
  children
}: {
  title: string;
  description?: string;
  actionHref?: string;
  actionLabel?: string;
  children?: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
          {description && (
            <p className="mt-1 text-sm text-slate-500">{description}</p>
          )}
        </div>
        {actionHref && actionLabel && (
          <Link href={actionHref}>
            <Button>
              <Plus className="h-4 w-4" />
              {actionLabel}
            </Button>
          </Link>
        )}
      </div>
      {children}
    </div>
  );
}
