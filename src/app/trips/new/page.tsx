import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { db } from "@/lib/db";
import { TripForm } from "../trip-form";

export default function NewTripPage({
  searchParams
}: {
  searchParams: { error?: string };
}) {
  return (
    <AppShell>
      <Link
        href="/trips"
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to trips
      </Link>
      <h2 className="mb-5 text-xl font-semibold text-slate-900">New Trip</h2>
      <Card className="max-w-3xl">
        <CardBody>
          <TripForm
            action="create"
            error={searchParams.error}
            loads={db.loads}
            drivers={db.drivers}
            trucks={db.trucks}
            trailers={db.trailers}
          />
        </CardBody>
      </Card>
    </AppShell>
  );
}