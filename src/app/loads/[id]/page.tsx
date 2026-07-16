import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Badge, formatStatusLabel } from "@/components/ui/badge";
import { db } from "@/lib/db";
import { formatCurrency, formatDate, formatDateTime } from "@/lib/utils";
import { loadStatusVariant } from "@/lib/status";
import { ArrowLeft, MapPin, Bot, Truck, Users } from "lucide-react";
import { assignLoadAction, setLoadStatusAction } from "../actions";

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
  const docs = db.documents.filter(
    (d) => d.entityType === "load" && d.entityId === load.id
  );
  const availableDrivers = db.drivers.filter((d) => d.status === "available");

  return (
    <AppShell>
      <Link
        href="/loads"
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to loads
      </Link>

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-semibold text-slate-900">
            {load.referenceNumber}
          </h2>
          <Badge variant={loadStatusVariant(load.status)}>
            {formatStatusLabel(load.status)}
          </Badge>
        </div>
        <Link
          href={`/loads/${load.id}/edit`}
          className="rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-slate-700 hover:bg-surface-muted"
        >
          Edit
        </Link>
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
            <CardBody>
              <form action={assignLoadAction} className="space-y-3">
                <input type="hidden" name="id" value={load.id} />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <label className="text-sm">
                    <span className="mb-1 block text-xs font-medium text-slate-500">
                      Driver
                    </span>
                    <select
                      name="driverId"
                      defaultValue={load.driverId ?? ""}
                      className="h-10 w-full rounded-lg border border-surface-border bg-surface px-3 text-sm"
                    >
                      <option value="">— Unassigned —</option>
                      {db.drivers.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.firstName} {d.lastName}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="text-sm">
                    <span className="mb-1 block text-xs font-medium text-slate-500">
                      Truck
                    </span>
                    <select
                      name="truckId"
                      defaultValue={load.truckId ?? ""}
                      className="h-10 w-full rounded-lg border border-surface-border bg-surface px-3 text-sm"
                    >
                      <option value="">— Unassigned —</option>
                      {db.trucks.map((t) => (
                        <option key={t.id} value={t.id}>{t.unitNumber}</option>
                      ))}
                    </select>
                  </label>
                  <label className="text-sm">
                    <span className="mb-1 block text-xs font-medium text-slate-500">
                      Trailer
                    </span>
                    <select
                      name="trailerId"
                      defaultValue={load.trailerId ?? ""}
                      className="h-10 w-full rounded-lg border border-surface-border bg-surface px-3 text-sm"
                    >
                      <option value="">— None —</option>
                      {db.trailers.map((t) => (
                        <option key={t.id} value={t.id}>{t.unitNumber}</option>
                      ))}
                    </select>
                  </label>
                </div>
                <button
                  type="submit"
                  className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
                >
                  Save assignment
                </button>
              </form>

              <div className="mt-4 flex items-center gap-3 rounded-lg bg-surface-muted p-3 text-sm">
                <Users className="h-4 w-4 text-slate-400" />
                <span className="text-slate-700">
                  {driver
                    ? `${driver.firstName} ${driver.lastName}`
                    : "Unassigned"}
                </span>
                <Truck className="h-4 w-4 text-slate-400" />
                <span className="text-slate-700">
                  {truck ? truck.unitNumber : "Unassigned"}
                </span>
                {trailer && (
                  <span className="text-slate-700">· {trailer.unitNumber}</span>
                )}
              </div>

              <form action={setLoadStatusAction} className="mt-4 flex items-center gap-2">
                <input type="hidden" name="id" value={load.id} />
                <span className="text-sm text-slate-500">Status:</span>
                <select
                  name="status"
                  defaultValue={load.status}
                  className="h-9 rounded-lg border border-surface-border bg-surface px-3 text-sm"
                >
                  {["draft", "assigned", "picked_up", "in_transit", "delivered", "completed", "cancelled"].map(
                    (s) => (
                      <option key={s} value={s}>
                        {formatStatusLabel(s as any)}
                      </option>
                    )
                  )}
                </select>
                <button
                  type="submit"
                  className="rounded-lg border border-surface-border px-3 py-2 text-sm font-medium text-slate-700 hover:bg-surface"
                >
                  Update
                </button>
              </form>
            </CardBody>
          </Card>

          {docs.length > 0 && (
            <Card>
              <CardHeader title="Documents" />
              <CardBody className="space-y-1 text-sm">
                {docs.map((d) => (
                  <div key={d.id} className="flex justify-between">
                    <span className="text-slate-700">{d.name}</span>
                    <span className="text-xs text-slate-400">{d.type}</span>
                  </div>
                ))}
              </CardBody>
            </Card>
          )}
        </div>

        <div className="space-y-5">
          <Card>
            <CardHeader title="Financials & Schedule" />
            <CardBody className="space-y-3 text-sm">
              <Row label="Rate" value={formatCurrency(load.rate)} />
              <Row label="Miles" value={load.miles ? String(load.miles) : "—"} />
              <Row
                label="Rate / Mile"
                value={load.miles ? formatCurrency(load.rate / load.miles) : "—"}
              />
              <Row label="Pickup" value={formatDate(load.pickupDate)} />
              <Row label="Delivery" value={formatDate(load.deliveryDate)} />
              <Row label="Broker" value={broker?.name ?? "—"} />
              <Row label="Customer" value={customer?.name ?? "—"} />
              {load.rateConfirmationNumber && (
                <Row label="Rate Con #" value={load.rateConfirmationNumber} />
              )}
            </CardBody>
          </Card>

          <Card>
            <CardHeader
              title="AI Suggestion"
              action={<Bot className="h-4 w-4 text-brand-600" />}
            />
            <CardBody>
              {availableDrivers.length > 0 ? (
                <div className="rounded-lg bg-brand-50 p-3 text-xs text-brand-800">
                  <p className="font-medium">Recommended driver</p>
                  <p className="mt-1 text-brand-700/80">
                    {availableDrivers
                      .map((d) => `${d.firstName} ${d.lastName}`)
                      .join(", ")}{" "}
                    is available for assignment. Estimated pay:{" "}
                    {formatCurrency(
                      Math.round(
                        (load.miles ?? 0) *
                          (availableDrivers[0].payRatePerMile ?? 0.6)
                      )
                    )}
                    .
                  </p>
                </div>
              ) : (
                <p className="text-xs text-slate-500">
                  No drivers currently available.
                </p>
              )}
            </CardBody>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-slate-500">{label}</span>
      <span className="text-slate-800">{value}</span>
    </div>
  );
}
