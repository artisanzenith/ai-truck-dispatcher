import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { ModuleShell } from "@/components/module-shell";
import { Card, CardBody } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/stat-card";
import { db } from "@/lib/db";
import { formatDate, formatStatusLabel } from "@/lib/utils";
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

export default function DriversPage() {
  const drivers = db.drivers;
  return (
    <AppShell>
      <ModuleShell
        title="Drivers"
        description="Manage your driver roster, licensing, and availability."
        actionHref="/drivers/new"
        actionLabel="Add Driver"
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {drivers.map((d) => {
          const expiry = new Date(d.cdlExpiry).getTime();
          const soon = expiry - Date.now() < 1000 * 60 * 60 * 24 * 30;
          return (
            <Link key={d.id} href={`/drivers/${d.id}`} className="block">
              <Card>
                <CardBody>
                <div className="flex items-center gap-3">
                  <Avatar name={`${d.firstName} ${d.lastName}`} />
                  <div>
                    <p className="font-medium text-slate-900">
                      {d.firstName} {d.lastName}
                    </p>
                    <p className="text-xs text-slate-500">
                      {d.licenseClass} CDL · {d.licenseState}
                    </p>
                  </div>
                  <div className="ml-auto">
                    <Badge variant={driverVariant(d.status)}>
                      {formatStatusLabel(d.status)}
                    </Badge>
                  </div>
                </div>
                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <dt className="text-xs text-slate-500">License #</dt>
                    <dd className="text-slate-800">{d.licenseNumber}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">CDL Expiry</dt>
                    <dd
                      className={
                        soon ? "font-medium text-rose-600" : "text-slate-800"
                      }
                    >
                      {formatDate(d.cdlExpiry)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Pay / Mile</dt>
                    <dd className="text-slate-800">
                      ${d.payRatePerMile?.toFixed(2) ?? "—"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Phone</dt>
                    <dd className="text-slate-800">{d.phone ?? "—"}</dd>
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
