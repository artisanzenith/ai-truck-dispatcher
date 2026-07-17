import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { db } from "@/lib/db";
import { TripForm } from "../../trip-form";

export default function EditTripPage({
  params,
  searchParams
}: {
  params: { id: string };
  searchParams: { error?: string };
}) {
  const trip = db.trips.find((t) => t.id === params.id);
  if (!trip) notFound();
  return (
    <AppShell>
      <Link
        href="/trips"
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to trips
      </Link>
      <h2 className="mb-5 text-xl font-semibold text-slate-900">Edit Trip</h2>
      <Card className="max-w-3xl">
        <CardBody>
          <TripForm
            trip={trip}
            action="update"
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