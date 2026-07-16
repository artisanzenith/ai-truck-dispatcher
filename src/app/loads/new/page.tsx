import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody } from "@/components/ui/card";
import { db } from "@/lib/db";
import { ArrowLeft } from "lucide-react";
import { LoadForm } from "../load-form";

export default function NewLoadPage({
  searchParams
}: {
  searchParams: { error?: string };
}) {
  return (
    <AppShell>
      <Link
        href="/loads"
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to loads
      </Link>
      <h2 className="mb-5 text-xl font-semibold text-slate-900">New Load</h2>
      <Card className="max-w-4xl">
        <CardBody>
          <LoadForm
            action="create"
            error={searchParams.error}
            drivers={db.drivers}
            trucks={db.trucks}
            trailers={db.trailers}
            brokers={db.brokers}
            customers={db.customers}
          />
        </CardBody>
      </Card>
    </AppShell>
  );
}
