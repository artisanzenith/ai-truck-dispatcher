import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Badge, formatStatusLabel } from "@/components/ui/badge";
import { db } from "@/lib/db";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";
import { setTripStatusAction } from "../actions";
import type { TripStatus } from "@/lib/types";

function tripVariant(status: TripStatus): "default" | "success" | "warning" | "danger" | "brand" {
  switch (status) {
    case "planned":
      return "default";
    case "active":
      return "brand";
    case "completed":
      return "success";
    default:
      return "danger";
  }
}

export default function TripDetailPage({
  params
}: {
  params: { id: string };
}) {
  const trip = db.trips.find((t) => t.id === params.id);
  if (!trip) notFound();
  const load = db.loads.find((l) => l.id === trip.loadId);
  const driver = db.drivers.find((d) => d.id === trip.driverId);
  const truck = db.trucks.find((t) => t.id === trip.truckId);
  const trailer = db.trailers.find((t) => t.id === trip.trailerId);

  const distanceMiles =
    trip.endOdometer && trip.startOdometer
      ? trip.endOdometer - trip.startOdometer
      : load?.miles;

  return (
    <AppShell>
      <Link
        href="/trips"
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to trips
      </Link>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-semibold text-slate-900">
            Trip for {load?.referenceNumber ?? "Load"}
          </h2>
          <Badge variant={tripVariant(trip.status)}>
            {formatStatusLabel(trip.status)}
          </Badge>
        </div>
        <Link
          href={`/trips/${trip.id}/edit`}
          className="rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-slate-700 hover:bg-surface-muted"
        >
          Edit
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Trip Details" />
          <CardBody className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-xs text-slate-500">Load</p>
              <p className="font-medium text-slate-900">
                {load?.referenceNumber ?? "—"}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Driver</p>
              <p className="font-medium text-slate-900">
                {driver ? `${driver.firstName} ${driver.lastName}` : "Unassigned"}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Truck</p>
              <p className="font-medium text-slate-900">{truck ? truck.unitNumber : "Unassigned"}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Trailer</p>
              <p className="font-medium text-slate-900">
                {trailer ? trailer.unitNumber : "None"}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Status</p>
              <p className="font-medium text-slate-900">
                {formatStatusLabel(trip.status)}
              </p>
            </div>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Route & Metrics" />
          <CardBody className="space-y-3">
            <div className="flex justify-between">
              <span className="text-slate-500">Distance</span>
              <span className="text-slate-800">
                {distanceMiles !== null ? `${distanceMiles} mi` : "—"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Start ODO</span>
              <span className="text-slate-800">{trip.startOdometer ?? "—"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">End ODO</span>
              <span className="text-slate-800">{trip.endOdometer ?? "—"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Fuel Cost</span>
              <span className="text-slate-800">
                ${trip.fuelCost ? trip.fuelCost.toFixed(2) : "—"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Tolls</span>
              <span className="text-slate-800">
                ${trip.tolls ? trip.tolls.toFixed(2) : "—"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Planned Departure</span>
              <span className="text-slate-800">{formatDate(trip.plannedDeparture)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Actual Departure</span>
              <span className="text-slate-800">{formatDate(trip.actualDeparture)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Planned Arrival</span>
              <span className="text-slate-800">{formatDate(trip.plannedArrival)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Actual Arrival</span>
              <span className="text-slate-800">{formatDate(trip.actualArrival)}</span>
            </div>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Actions" />
          <CardBody className="space-y-3">
            <form action={setTripStatusAction} className="space-y-2">
              <input type="hidden" name="id" value={trip.id} />
              <label className="block">
                <span className="mb-1 block text-xs font-medium text-slate-500">Change status</span>
                <select
                  name="status"
                  defaultValue={trip.status}
                  className="h-9 w-full rounded-lg border border-surface-border bg-surface px-3 text-sm"
                >
                  {["planned", "active", "completed", "cancelled"].map((s) => (
                    <option key={s} value={s}>
                      {formatStatusLabel(s as any)}
                    </option>
                  ))}
                </select>
              </label>
              <button type="submit" className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700">
                Update status
              </button>
            </form>
          </CardBody>
        </Card>
      </div>
    </AppShell>
  );
}