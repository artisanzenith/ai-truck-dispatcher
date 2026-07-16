import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function PlaceholderNew({
  title,
  backHref
}: {
  title: string;
  backHref: string;
}) {
  return (
    <AppShell>
      <Link
        href={backHref}
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back
      </Link>
      <h2 className="mb-5 text-xl font-semibold text-slate-900">{title}</h2>
      <Card>
        <CardBody className="space-y-4">
          <p className="text-sm text-slate-500">
            Form scaffolding for this module is ready. Wire this to the data
            layer to create records.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="h-10 rounded-lg bg-surface-muted" />
            <div className="h-10 rounded-lg bg-surface-muted" />
            <div className="h-10 rounded-lg bg-surface-muted" />
            <div className="h-10 rounded-lg bg-surface-muted" />
          </div>
          <div className="flex gap-2">
            <Button>Save</Button>
            <Button variant="secondary">Cancel</Button>
          </div>
        </CardBody>
      </Card>
    </AppShell>
  );
}
