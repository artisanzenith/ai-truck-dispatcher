import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { ModuleShell } from "@/components/module-shell";
import { Card, CardBody } from "@/components/ui/card";
import { Badge, formatStatusLabel } from "@/components/ui/badge";
import { db } from "@/lib/db";
import { formatCurrency, formatDate } from "@/lib/utils";
import { loadStatusVariant } from "@/lib/status";
import { Plus } from "lucide-react";

export default function LoadsPage() {
  const loads = [...db.loads].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
  return (
    <AppShell>
      <ModuleShell
        title="Loads"
        description="Manage the complete lifecycle of every load."
        actionHref="/loads/new"
        actionLabel="New Load"
      />
      <Card>
        <CardBody className="p-0">
          <table className="w-full text-sm">
            <thead className="border-b border-surface-border text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Reference</th>
                <th className="px-5 py-3">Broker / Customer</th>
                <th className="px-5 py-3">Equipment</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Rate</th>
                <th className="px-5 py-3">Pickup</th>
                <th className="px-5 py-3">Delivery</th>
              </tr>
            </thead>
            <tbody>
              {loads.map((l) => {
                const broker = db.brokers.find((b) => b.id === l.brokerId);
                const customer = db.customers.find(
                  (c) => c.id === l.customerId
                );
                return (
                  <tr
                    key={l.id}
                    className="border-b border-surface-border last:border-0 hover:bg-surface-muted"
                  >
                    <td className="px-5 py-3">
                      <Link
                        href={`/loads/${l.id}`}
                        className="font-medium text-brand-700 hover:underline"
                      >
                        {l.referenceNumber}
                      </Link>
                    </td>
                    <td className="px-5 py-3 text-slate-600">
                      {broker?.name ?? customer?.name ?? "—"}
                    </td>
                    <td className="px-5 py-3 text-slate-600">
                      {l.equipment.replace("_", " ")}
                    </td>
                    <td className="px-5 py-3">
                      <Badge variant={loadStatusVariant(l.status)}>
                        {formatStatusLabel(l.status)}
                      </Badge>
                    </td>
                    <td className="px-5 py-3 font-medium text-slate-900">
                      {formatCurrency(l.rate)}
                    </td>
                    <td className="px-5 py-3 text-slate-500">
                      {formatDate(l.pickupDate)}
                    </td>
                    <td className="px-5 py-3 text-slate-500">
                      {formatDate(l.deliveryDate)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </CardBody>
      </Card>
    </AppShell>
  );
}
