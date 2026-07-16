import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Badge, formatStatusLabel } from "@/components/ui/badge";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";
import type { TrailerStatus, TrailerType } from "@/lib/types";

function trailerVariant(
  status: TrailerStatus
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

const typeLabel: Record<TrailerType, string> = {
  dry_van: "Dry Van",
  reefer: "Reefer",
  flatbed: "Flatbed",
  step_deck: "Step Deck",
  tanker: "Tanker",
  lowboy: "Lowboy"
};

export default function TrailerDetailPage({
  params
}: {
  params: { id: string };
}) {
  const trailer = db.trailers.find((t) => t.id === params.id);
  if (!trailer) notFound();
  const loads = db.loads.filter((l) => l.trailerId === trailer.id);
  const inspSoon =
    trailer.nextInspectionDue &&
    new Date(trailer.nextInspectionDue).getTime() - Date.now() <
      1000 * 60 * 60 * 24 * 30;

  return (
    <AppShell>
      <Link
        href="/trailers"
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to trailers
      </Link>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-semibold text-slate-900">
            Unit {trailer.unitNumber}
          </h2>
          <Badge variant={trailerVariant(trailer.status)}>
            {formatStatusLabel(trailer.status)}
          </Badge>
        </div>
        <Link
          href={`/trailers/${trailer.id}/edit`}
          className="rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-slate-700 hover:bg-surface-muted"
        >
          Edit
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Trailer Details" subtitle={typeLabel[trailer.trailerType]} />
          <CardBody className="grid grid-cols-2 gap-4 text-sm">
            <Field label="VIN" value={trailer.vin} />
            <Field
              label="Plate"
              value={`${trailer.plate ?? "—"} ${trailer.plateState ?? ""}`}
            />
            <Field label="Make" value={trailer.make ?? "—"} />
            <Field label="Year" value={String(trailer.year ?? "—")} />
            <Field
              label="Length"
              value={trailer.lengthFeet ? `${trailer.lengthFeet} ft` : "—"}
            />
            <Field
              label="Capacity"
              value={trailer.capacityLbs ? `${trailer.capacityLbs} lbs` : "—"}
            />
            <Field
              label="Next inspection"
              value={formatDate(trailer.nextInspectionDue)}
              warn={!!inspSoon}
            />
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Loads" />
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
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </CardBody>
        </Card>
      </div>
    </AppShell>
  );
}

function Field({
  label,
  value,
  warn
}: {
  label: string;
  value: string;
  warn?: boolean;
}) {
  return (
    <div>
      <p className="text-xs text-slate-500">{label}</p>
      <p className={warn ? "font-medium text-rose-600" : "text-slate-800"}>
        {value}
      </p>
    </div>
  );
}
