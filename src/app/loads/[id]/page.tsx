import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { db } from "@/lib/db";
import {
  formatCurrency,
  formatDate,
  formatDateTime,
  formatStatusLabel
} from "@/lib/utils";
import { loadStatusVariant } from "@/lib/status";
import {
  ArrowLeft,
  MapPin,
  Bot,
  Truck,
  Users
} from "lucide-react";

export default function LoadDetailPage({
  params
}: {
  params: { id: string };
}) {
  const load = db.loads.find((l) => l.id === params.id);
  if (!load) notFound();

  const broker = db.brokers.find((b) => b.id === load.brokerId);
  const customer = db.customers.find((c) => c.id === load.customerId);
  const driver = db.drivers.find((d) => d.id === load.driverId);
  const truck = db.trucks.find((t) => t.id === load.truckId);
  const trailer = db.trailers.find((t) => t.id === load.trailerId);
  const trip = db.trips.find((t) => t.loadId === load.id);
  const docs = db.documents.filter(
    (d) => d.entityType === "load" && d.entityId === load.id
  );
  const insights = db.insights.filter((i) => i.category === "driver_suggestion");

  return (
    <AppShell>
      <Link
        href="/loads"
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to loads
      </Link>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-semibold text-slate-900">
              {load.referenceNumber}
            </h2>
            <Badge variant={loadStatusVariant(load.status)}>
              {formatStatusLabel(load.status)}
            </Badge>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            {load.commodity} · {load.equipment.replace("_", " ")} ·{" "}
            {load.weightLbs ? `${load.weightLbs.toLocaleString()} lbs` : "—"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <Card>
            <CardHeader title="Stops" />
            <CardBody className="space-y-3">
              {load.stops.length === 0 && (
                <p className="text-sm text-slate-500">
                  No stops configured for this load yet.
                </p>
              )}
              {load.stops.map((s) => {
                const party = db.customers.find((c) => c.id === s.customerId);
                return (
                  <div
                    key={s.id}
                    className="flex items-start gap-3 rounded-lg border border-surface-border p-3"
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                        s.type === "pickup"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-brand-100 text-brand-700"
                      }`}
                    >
                      {s.sequence}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-slate-900">
                          {party?.name ?? "Unknown"}
                        </p>
                        <span className="text-xs uppercase text-slate-400">
                          {s.type}
                        </span>
                      </div>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                        <MapPin className="h-3.5 w-3.5" />
                        {s.address}, {s.city}, {s.state} {s.zip}
                      </p>
                      {s.appointmentTime && (
                        <p className="mt-0.5 text-xs text-slate-500">
                          Appt: {formatDateTime(s.appointmentTime)}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Assignment" />
            <CardBody className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-slate-400" />
                <div>
                  <p className="text-xs text-slate-500">Driver</p>
                  <p className="text-sm font-medium text-slate-900">
                    {driver
                      ? `${driver.firstName} ${driver.lastName}`
                      : "Unassigned"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-slate-400" />
                <div>
                  <p className="text-xs text-slate-500">Truck</p>
                  <p className="text-sm font-medium text-slate-900">
                    {truck ? truck.unitNumber : "Unassigned"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-slate-400" />
                <div>
                  <p className="text-xs text-slate-500">Trailer</p>
                  <p className="text-sm font-medium text-slate-900">
                    {trailer ? trailer.unitNumber : "None"}
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="space-y-5">
          <Card>
            <CardHeader title="Financials & Schedule" />
            <CardBody className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Rate</span>
                <span className="font-medium text-slate-900">
                  {formatCurrency(load.rate)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Miles</span>
                <span className="text-slate-800">
                  {load.miles ?? "—"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Rate / Mile</span>
                <span className="text-slate-800">
                  {load.miles ? formatCurrency(load.rate / load.miles) : "—"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Pickup</span>
                <span className="text-slate-800">
                  {formatDate(load.pickupDate)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Delivery</span>
                <span className="text-slate-800">
                  {formatDate(load.deliveryDate)}
                </span>
              </div>
              <div className="flex justify-between border-t border-surface-border pt-3">
                <span className="text-slate-500">Broker</span>
                <span className="text-slate-800">
                  {broker?.name ?? "—"}
                </span>
              </div>
              {load.rateConfirmationNumber && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Rate Con #</span>
                  <span className="text-slate-800">
                    {load.rateConfirmationNumber}
                  </span>
                </div>
              )}
            </CardBody>
          </Card>

          <Card>
            <CardHeader
              title="AI Suggestions"
              action={<Bot className="h-4 w-4 text-brand-600" />}
            />
            <CardBody className="space-y-3">
              {insights.map((i) => (
                <div
                  key={i.id}
                  className="rounded-lg bg-brand-50 p-3 text-xs text-brand-800"
                >
                  <p className="font-medium">{i.title}</p>
                  <p className="mt-1 text-brand-700/80">{i.detail}</p>
                  <p className="mt-1 text-[11px] text-brand-600">
                    Confidence: {Math.round(i.confidence * 100)}%
                  </p>
                </div>
              ))}
            </CardBody>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
