import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { ModuleShell } from "@/components/module-shell";
import { Card, CardBody } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { db } from "@/lib/db";
import { formatCurrency, formatDate, formatStatusLabel } from "@/lib/utils";
import type { TripStatus } from "@/lib/types";
import { Route, Fuel } from "lucide-react";

function tripVariant(
  status: TripStatus
): "default" | "success" | "warning" | "danger" | "brand" {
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

export default function TripsPage() {
  const trips = [...db.trips].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
  return (
    <AppShell>
      <ModuleShell
        title="Trips"
        description="Live and historical trip records for dispatched loads."
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
{trips.map((t) => {
          const load = db.loads.find((l) => l.id === t.loadId);
          const driver = db.drivers.find((d) => d.id === t.driverId);
          const truck = db.trucks.find((x) => x.id === t.truckId);
          const miles =
            t.startOdometer && t.endOdometer
              ? t.endOdometer - t.startOdometer
              : load?.miles;
          return (
            <Link key={t.id} href={`/trips/${t.id}`} className="block">
              <Card>
                <CardBody>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Route className="h-4 w-4 text-brand-600" />
                      <p className="font-medium text-slate-900">
                        {load?.referenceNumber ?? "Trip"}
                      </p>
                    </div>
                    <Badge variant={tripVariant(t.status)}>
                      {formatStatusLabel(t.status)}
                    </Badge>
                  </div>
                  <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <dt className="text-xs text-slate-500">Driver</dt>
                      <dd className="text-slate-800">
                        {driver
                          ? `${driver.firstName} ${driver.lastName}`
                          : "—"}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Truck</dt>
                      <dd className="text-slate-800">
                        {truck?.unitNumber ?? "—"}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Departure</dt>
                      <dd className="text-slate-800">
                        {formatDate(t.actualDeparture ?? t.plannedDeparture)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Arrival</dt>
                      <dd className="text-slate-800">
                        {formatDate(t.actualArrival ?? t.plannedArrival)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Distance</dt>
                      <dd className="text-slate-800">
                        {miles ? `${miles} mi` : "—"}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Fuel + Tolls</dt>
                      <dd className="text-slate-800">
                        {t.fuelCost || t.tolls
                          ? formatCurrency((t.fuelCost ?? 0) + (t.tolls ?? 0))
                          : "—"}
                      </dd>
                    </div>
                  </dl>
                </CardBody>
              </Card>
            </Link>
          );
        })}
      </div>
    </AppShell>
  );
}
