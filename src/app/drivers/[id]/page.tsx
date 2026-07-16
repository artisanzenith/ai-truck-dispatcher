import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Badge, formatStatusLabel } from "@/components/ui/badge";
import { db } from "@/lib/db";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";
import type { DriverStatus } from "@/lib/types";

function driverVariant(
  status: DriverStatus
): "success" | "brand" | "warning" | "danger" {
  switch (status) {
    case "available":
      return "success";
    case "on_duty":
      return "brand";
    case "off_duty":
      return "warning";
    default:
      return "danger";
  }
}

export default function DriverDetailPage({
  params
}: {
  params: { id: string };
}) {
  const driver = db.drivers.find((d) => d.id === params.id);
  if (!driver) notFound();
  const loads = db.loads.filter((l) => l.driverId === driver.id);
  const cdlSoon =
    new Date(driver.cdlExpiry).getTime() - Date.now() <
    1000 * 60 * 60 * 24 * 30;

  return (
    <AppShell>
      <Link
        href="/drivers"
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to drivers
      </Link>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-semibold text-slate-900">
            {driver.firstName} {driver.lastName}
          </h2>
          <Badge variant={driverVariant(driver.status)}>
            {formatStatusLabel(driver.status)}
          </Badge>
        </div>
        <Link
          href={`/drivers/${driver.id}/edit`}
          className="rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-slate-700 hover:bg-surface-muted"
        >
          Edit
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="License & Contact" />
          <CardBody className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="License #" value={`${driver.licenseClass} · ${driver.licenseNumber}`} />
            <Field label="State" value={driver.licenseState} />
            <Field
              label="CDL Expiry"
              value={formatDate(driver.cdlExpiry)}
              danger={cdlSoon}
            />
            <Field label="Hire date" value={formatDate(driver.hireDate)} />
            <Field label="Email" value={driver.email ?? "—"} />
            <Field label="Phone" value={driver.phone ?? "—"} />
            <Field label="Pay / mile" value={driver.payRatePerMile ? `$${driver.payRatePerMile.toFixed(2)}` : "—"} />
            <Field label="Home" value={driver.homeAddress ?? "—"} />
            <Field label="Emergency contact" value={driver.emergencyContactName ?? "—"} />
            <Field label="Emergency phone" value={driver.emergencyContactPhone ?? "—"} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Summary" />
          <CardBody className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Assigned loads</span>
              <span className="font-medium text-slate-900">{loads.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Total revenue</span>
              <span className="font-medium text-slate-900">
                {formatCurrency(loads.reduce((s, l) => s + l.rate, 0))}
              </span>
            </div>
            {driver.notes && (
              <p className="mt-2 rounded-lg bg-surface-muted p-3 text-xs text-slate-500">
                {driver.notes}
              </p>
            )}
          </CardBody>
        </Card>
      </div>

      <Card className="mt-5">
        <CardHeader title="Assigned Loads" />
        <CardBody className="p-0">
          {loads.length === 0 ? (
            <p className="px-5 py-4 text-sm text-slate-500">
              No loads assigned to this driver yet.
            </p>
          ) : (
            <table className="w-full text-sm">
              <thead className="border-b border-surface-border text-left text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3">Reference</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Rate</th>
                  <th className="px-5 py-3">Delivery</th>
                </tr>
              </thead>
              <tbody>
                {loads.map((l) => (
                  <tr key={l.id} className="border-b border-surface-border last:border-0">
                    <td className="px-5 py-3 font-medium text-brand-700">
                      <Link href={`/loads/${l.id}`}>{l.referenceNumber}</Link>
                    </td>
                    <td className="px-5 py-3">
                      <Badge variant="brand">{formatStatusLabel(l.status)}</Badge>
                    </td>
                    <td className="px-5 py-3">{formatCurrency(l.rate)}</td>
                    <td className="px-5 py-3 text-slate-500">
                      {formatDate(l.deliveryDate)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </CardBody>
      </Card>
    </AppShell>
  );
}

function Field({
  label,
  value,
  danger
}: {
  label: string;
  value: string;
  danger?: boolean;
}) {
  return (
    <div>
      <p className="text-xs text-slate-500">{label}</p>
      <p className={`text-sm ${danger ? "font-medium text-rose-600" : "text-slate-800"}`}>
        {value}
      </p>
    </div>
  );
}
