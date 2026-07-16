import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Badge, formatStatusLabel } from "@/components/ui/badge";
import { db } from "@/lib/db";
import { formatDate, formatNumber } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";
import type { TruckStatus } from "@/lib/types";

function truckVariant(
  status: TruckStatus
): "success" | "brand" | "warning" | "danger" {
  switch (status) {
    case "available":
      return "success";
    case "in_use":
      return "brand";
    case "maintenance":
      return "warning";
    default:
      return "danger";
  }
}

function due(iso?: string) {
  if (!iso) return { text: "—", warn: false };
  const diff = new Date(iso).getTime() - Date.now();
  return {
    text: formatDate(iso),
    warn: diff < 1000 * 60 * 60 * 24 * 30
  };
}

export default function TruckDetailPage({
  params
}: {
  params: { id: string };
}) {
  const truck = db.trucks.find((t) => t.id === params.id);
  if (!truck) notFound();
  const loads = db.loads.filter((l) => l.truckId === truck.id);
  const insp = due(truck.nextInspectionDue);
  const ins = due(truck.insuranceExpiry);
  const reg = due(truck.registrationExpiry);

  return (
    <AppShell>
      <Link
        href="/trucks"
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to trucks
      </Link>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-semibold text-slate-900">
            Unit {truck.unitNumber}
          </h2>
          <Badge variant={truckVariant(truck.status)}>
            {formatStatusLabel(truck.status)}
          </Badge>
        </div>
        <Link
          href={`/trucks/${truck.id}/edit`}
          className="rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-slate-700 hover:bg-surface-muted"
        >
          Edit
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Unit Details" subtitle={`${truck.year} ${truck.make} ${truck.model}`} />
          <CardBody className="grid grid-cols-2 gap-4 text-sm">
            <Field label="VIN" value={truck.vin} />
            <Field label="Plate" value={`${truck.plate ?? "—"} ${truck.plateState ?? ""}`} />
            <Field label="Mileage" value={formatNumber(truck.mileage)} />
            <Field label="Status" value={formatStatusLabel(truck.status)} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Compliance" />
          <CardBody className="space-y-3 text-sm">
            <Compliance label="Next inspection" d={insp} />
            <Compliance label="Insurance" d={ins} />
            <Compliance label="Registration" d={reg} />
          </CardBody>
        </Card>
      </div>

      <Card className="mt-5">
        <CardHeader title="Loads on this unit" />
        <CardBody className="p-0">
          {loads.length === 0 ? (
            <p className="px-5 py-4 text-sm text-slate-500">No loads yet.</p>
          ) : (
            <table className="w-full text-sm">
              <tbody>
                {loads.map((l) => (
                  <tr key={l.id} className="border-b border-surface-border last:border-0">
                    <td className="px-5 py-3 font-medium text-brand-700">
                      <Link href={`/loads/${l.id}`}>{l.referenceNumber}</Link>
                    </td>
                    <td className="px-5 py-3 text-slate-500">
                      {formatStatusLabel(l.status)}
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

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-slate-500">{label}</p>
      <p className="text-slate-800">{value}</p>
    </div>
  );
}

function Compliance({
  label,
  d
}: {
  label: string;
  d: { text: string; warn: boolean };
}) {
  return (
    <div className="flex justify-between">
      <span className="text-slate-500">{label}</span>
      <span className={d.warn ? "font-medium text-rose-600" : "text-slate-800"}>
        {d.text}
      </span>
    </div>
  );
}
