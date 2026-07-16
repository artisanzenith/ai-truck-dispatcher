import { AppShell } from "@/components/app-shell";
import { ModuleShell } from "@/components/module-shell";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { db } from "@/lib/db";
import { formatCurrency, formatNumber } from "@/lib/utils";
import {
  DollarSign,
  PackageCheck,
  Package,
  Truck,
  TrendingUp
} from "lucide-react";

export default function ReportsPage() {
  const { loads, drivers, trucks, invoices, trips } = db;

  const completed = loads.filter((l) => l.status === "completed");
  const active = loads.filter((l) =>
    ["assigned", "picked_up", "in_transit"].includes(l.status)
  );
  const totalRevenue = invoices
    .filter((i) => i.status === "paid")
    .reduce((s, i) => s + i.amount, 0);
  const avgRate =
    loads.length > 0
      ? loads.reduce((s, l) => s + l.rate, 0) / loads.length
      : 0;
  const utilization =
    trucks.length > 0
      ? (trucks.filter((t) => t.status === "in_use").length / trucks.length) *
        100
      : 0;

  const byStatus = loads.reduce<Record<string, number>>((acc, l) => {
    acc[l.status] = (acc[l.status] ?? 0) + 1;
    return acc;
  }, {});

  const driverPerf = drivers
    .map((d) => {
      const driverLoads = loads.filter((l) => l.driverId === d.id);
      const rev = driverLoads.reduce((s, l) => s + l.rate, 0);
      return {
        name: `${d.firstName} ${d.lastName}`,
        loads: driverLoads.length,
        revenue: rev
      };
    })
    .sort((a, b) => b.revenue - a.revenue);

  return (
    <AppShell>
      <ModuleShell
        title="Reports"
        description="Operational analytics for revenue, loads, and fleet performance."
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          label="Total Revenue"
          value={formatCurrency(totalRevenue)}
          icon={<DollarSign className="h-4 w-4" />}
          accent="emerald"
        />
        <StatCard
          label="Completed Loads"
          value={String(completed.length)}
          icon={<PackageCheck className="h-4 w-4" />}
          accent="success"
        />
        <StatCard
          label="Active Loads"
          value={String(active.length)}
          icon={<Package className="h-4 w-4" />}
          accent="brand"
        />
        <StatCard
          label="Avg Rate / Load"
          value={formatCurrency(avgRate)}
          icon={<TrendingUp className="h-4 w-4" />}
          accent="amber"
        />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card>
          <CardHeader
            title="Loads by Status"
            subtitle="Distribution across lifecycle"
          />
          <CardBody className="space-y-3">
            {Object.entries(byStatus).map(([status, count]) => (
              <div key={status}>
                <div className="flex justify-between text-sm">
                  <span className="capitalize text-slate-600">
                    {status.replace("_", " ")}
                  </span>
                  <span className="font-medium text-slate-900">{count}</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-surface-muted">
                  <div
                    className="h-full bg-brand-500"
                    style={{ width: `${(count / loads.length) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            title="Fleet Utilization"
            subtitle="Trucks currently in use"
          />
          <CardBody>
            <div className="flex items-center gap-4">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                <Truck className="h-7 w-7" />
              </span>
              <div>
                <p className="text-3xl font-semibold text-slate-900">
                  {utilization.toFixed(0)}%
                </p>
                <p className="text-xs text-slate-500">
                  {trucks.filter((t) => t.status === "in_use").length} of{" "}
                  {trucks.length} units active
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-500">
              {trucks.filter((t) => t.status === "maintenance").length} in
              maintenance · {trucks.filter((t) => t.status === "available").length}{" "}
              available
            </p>
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            title="Driver Performance"
            subtitle="By revenue generated"
          />
          <CardBody className="space-y-2">
            {driverPerf.map((d) => (
              <div
                key={d.name}
                className="flex items-center justify-between text-sm"
              >
                <span className="text-slate-600">{d.name}</span>
                <span className="text-slate-500">
                  {d.loads} loads · {formatCurrency(d.revenue)}
                </span>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          label="Total Trips"
          value={String(trips.length)}
          hint={`${trips.filter((t) => t.status === "completed").length} completed`}
        />
        <StatCard
          label="Total Miles"
          value={formatNumber(
            loads.reduce((s, l) => s + (l.miles ?? 0), 0)
          )}
          hint="Across all loads"
        />
        <StatCard
          label="Drivers"
          value={String(drivers.length)}
          hint={`${drivers.filter((d) => d.status === "available").length} available`}
        />
        <StatCard
          label="Trucks"
          value={String(trucks.length)}
          hint={`${trucks.filter((t) => t.status === "available").length} available`}
        />
      </div>
    </AppShell>
  );
}
