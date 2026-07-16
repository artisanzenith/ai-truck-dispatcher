import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { db } from "@/lib/db";
import {
  Truck,
  Users,
  Package,
  Route,
  DollarSign,
  CheckCircle2,
  AlertTriangle,
  PackageCheck
} from "lucide-react";
import {
  formatCurrency,
  formatDate,
  formatStatusLabel
} from "@/lib/utils";

const statusVariant: Record<string, "default" | "success" | "warning" | "danger" | "info" | "brand"> = {
  draft: "default",
  assigned: "info",
  picked_up: "info",
  in_transit: "brand",
  delivered: "warning",
  completed: "success",
  cancelled: "danger"
};

export default function DashboardPage() {
  const { loads, drivers, trucks, trips, invoices, insights, notifications } = db;

  const activeLoads = loads.filter((l) =>
    ["assigned", "picked_up", "in_transit"].includes(l.status)
  ).length;
  const trucksInTransit = trips.filter((t) => t.status === "active").length;
  const availableDrivers = drivers.filter((d) => d.status === "available").length;
  const availableTrucks = trucks.filter((t) => t.status === "available").length;
  const delivered = loads.filter((l) => l.status === "delivered").length;
  const revenue = invoices
    .filter((i) => i.status === "paid")
    .reduce((s, i) => s + i.amount, 0);
  const outstanding = invoices
    .filter((i) => i.status === "sent" || i.status === "draft")
    .reduce((s, i) => s + i.amount, 0);

  const recentLoads = [...loads]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 5);

  return (
    <AppShell>
      <PageHeader
        title="Operations Dashboard"
        description="Real-time overview of your fleet, loads, and revenue."
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          label="Active Loads"
          value={String(activeLoads)}
          hint="Assigned, picked up, in transit"
          icon={<Package className="h-4 w-4" />}
          accent="brand"
        />
        <StatCard
          label="Available Drivers"
          value={String(availableDrivers)}
          hint={`${drivers.length} total`}
          icon={<Users className="h-4 w-4" />}
          accent="emerald"
        />
        <StatCard
          label="Available Trucks"
          value={String(availableTrucks)}
          hint={`${trucksInTransit} in transit`}
          icon={<Truck className="h-4 w-4" />}
          accent="sky"
        />
        <StatCard
          label="Delivered"
          value={String(delivered)}
          hint="Awaiting invoicing/completion"
          icon={<PackageCheck className="h-4 w-4" />}
          accent="amber"
        />
        <StatCard
          label="Revenue (Paid)"
          value={formatCurrency(revenue)}
          hint="Settled invoices"
          icon={<DollarSign className="h-4 w-4" />}
          accent="emerald"
        />
        <StatCard
          label="Outstanding"
          value={formatCurrency(outstanding)}
          hint="Sent + draft invoices"
          icon={<DollarSign className="h-4 w-4" />}
          accent="amber"
        />
        <StatCard
          label="Completed Trips"
          value={String(trips.filter((t) => t.status === "completed").length)}
          icon={<CheckCircle2 className="h-4 w-4" />}
          accent="success"
        />
        <StatCard
          label="Alerts"
          value={String(notifications.filter((n) => !n.read).length)}
          hint="Unread notifications"
          icon={<AlertTriangle className="h-4 w-4" />}
          accent="rose"
        />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Recent Loads"
            subtitle="Latest load activity across the fleet"
          />
          <CardBody className="p-0">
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
                {recentLoads.map((l) => (
                  <tr
                    key={l.id}
                    className="border-b border-surface-border last:border-0"
                  >
                    <td className="px-5 py-3 font-medium text-slate-900">
                      {l.referenceNumber}
                    </td>
                    <td className="px-5 py-3">
                      <Badge variant={statusVariant[l.status]}>
                        {formatStatusLabel(l.status)}
                      </Badge>
                    </td>
                    <td className="px-5 py-3">{formatCurrency(l.rate)}</td>
                    <td className="px-5 py-3 text-slate-500">
                      {formatDate(l.deliveryDate)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            title="AI Insights"
            subtitle="Recommended actions & alerts"
            action={
              <Badge variant="brand">{insights.length} new</Badge>
            }
          />
          <CardBody className="space-y-3">
            {insights.slice(0, 4).map((i) => (
              <div
                key={i.id}
                className="rounded-lg border border-surface-border p-3"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-900">
                    {i.title}
                  </p>
                  <span className="text-[11px] text-slate-400">
                    {Math.round(i.confidence * 100)}%
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-500">{i.detail}</p>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>
    </AppShell>
  );
}
