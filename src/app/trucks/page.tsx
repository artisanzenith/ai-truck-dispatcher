import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { ModuleShell } from "@/components/module-shell";
import { Card, CardBody } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { db } from "@/lib/db";
import { formatDate, formatNumber, formatStatusLabel } from "@/lib/utils";
import type { TruckStatus } from "@/lib/types";
import { Truck as TruckIcon } from "lucide-react";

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

export default function TrucksPage() {
  const trucks = db.trucks;
  return (
    <AppShell>
      <ModuleShell
        title="Trucks"
        description="Track units, status, mileage, and compliance dates."
        actionHref="/trucks/new"
        actionLabel="Add Truck"
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {trucks.map((t) => {
          const inspectionSoon =
            t.nextInspectionDue &&
            new Date(t.nextInspectionDue).getTime() - Date.now() <
              1000 * 60 * 60 * 24 * 30;
          return (
            <Link key={t.id} href={`/trucks/${t.id}`} className="block">
              <Card>
                <CardBody>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 text-brand-700">
                    <TruckIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-medium text-slate-900">
                      Unit {t.unitNumber}
                    </p>
                    <p className="text-xs text-slate-500">
                      {t.year} {t.make} {t.model}
                    </p>
                  </div>
                  <div className="ml-auto">
                    <Badge variant={truckVariant(t.status)}>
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
                      {t.plate} · {t.plateState}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Mileage</dt>
                    <dd className="text-slate-800">
                      {formatNumber(t.mileage)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Next Inspection</dt>
                    <dd
                      className={
                        inspectionSoon
                          ? "font-medium text-rose-600"
                          : "text-slate-800"
                      }
                    >
                      {formatDate(t.nextInspectionDue)}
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
