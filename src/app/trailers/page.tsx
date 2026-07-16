import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { ModuleShell } from "@/components/module-shell";
import { Card, CardBody } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { db } from "@/lib/db";
import { formatDate, formatStatusLabel } from "@/lib/utils";
import type { TrailerStatus, TrailerType } from "@/lib/types";
import { Truck as TrailerIcon } from "lucide-react";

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

export default function TrailersPage() {
  const trailers = db.trailers;
  return (
    <AppShell>
      <ModuleShell
        title="Trailers"
        description="Track trailers independently from power units."
        actionHref="/trailers/new"
        actionLabel="Add Trailer"
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {trailers.map((t) => (
          <Link key={t.id} href={`/trailers/${t.id}`} className="block">
            <Card>
              <CardBody>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 text-brand-700">
                  <TrailerIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-medium text-slate-900">
                    Unit {t.unitNumber}
                  </p>
                  <p className="text-xs text-slate-500">
                    {typeLabel[t.trailerType]}
                    {t.lengthFeet ? ` · ${t.lengthFeet}ft` : ""}
                  </p>
                </div>
                <div className="ml-auto">
                  <Badge variant={trailerVariant(t.status)}>
                    {formatStatusLabel(t.status)}
                  </Badge>
                </div>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-xs text-slate-500">VIN</dt>
                  <dd className="text-slate-800">{t.vin.slice(0, 8)}…</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Plate</dt>
                  <dd className="text-slate-800">
                    {t.plate ?? "—"} {t.plateState ?? ""}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Capacity</dt>
                  <dd className="text-slate-800">
                    {t.capacityLbs ? `${t.capacityLbs.toLocaleString()} lbs` : "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Next Inspection</dt>
                  <dd className="text-slate-800">
                    {formatDate(t.nextInspectionDue)}
                  </dd>
                </div>
              </dl>
              </CardBody>
            </Card>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
