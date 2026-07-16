import { AppShell } from "@/components/app-shell";
import { ModuleShell } from "@/components/module-shell";
import { Card, CardBody } from "@/components/ui/card";
import { Badge, formatStatusLabel } from "@/components/ui/badge";
import { db } from "@/lib/db";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { InvoiceStatus } from "@/lib/types";
import { Receipt } from "lucide-react";

function invoiceVariant(
  status: InvoiceStatus
): "default" | "success" | "warning" | "danger" | "info" | "brand" {
  switch (status) {
    case "draft":
      return "default";
    case "sent":
      return "info";
    case "paid":
      return "success";
    case "overdue":
      return "danger";
    default:
      return "warning";
  }
}

export default function InvoicesPage() {
  const invoices = [...db.invoices].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
  return (
    <AppShell>
      <ModuleShell
        title="Invoices"
        description="Generate invoices from completed loads. Accounting integrations planned."
        actionHref="/invoices/new"
        actionLabel="New Invoice"
      />
      <Card>
        <CardBody className="p-0">
          <table className="w-full text-sm">
            <thead className="border-b border-surface-border text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Invoice #</th>
                <th className="px-5 py-3">Customer</th>
                <th className="px-5 py-3">Loads</th>
                <th className="px-5 py-3">Amount</th>
                <th className="px-5 py-3">Due</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => {
                const customer = db.customers.find(
                  (c) => c.id === inv.customerId
                );
                return (
                  <tr
                    key={inv.id}
                    className="border-b border-surface-border last:border-0 hover:bg-surface-muted"
                  >
                    <td className="px-5 py-3 font-medium text-slate-900">
                      {inv.invoiceNumber}
                    </td>
                    <td className="px-5 py-3 text-slate-600">
                      {customer?.name ?? "—"}
                    </td>
                    <td className="px-5 py-3 text-slate-600">
                      {inv.loadIds.length}
                    </td>
                    <td className="px-5 py-3 font-medium text-slate-900">
                      {formatCurrency(inv.amount)}
                    </td>
                    <td className="px-5 py-3 text-slate-500">
                      {formatDate(inv.dueDate)}
                    </td>
                    <td className="px-5 py-3">
                      <Badge variant={invoiceVariant(inv.status)}>
                        {formatStatusLabel(inv.status)}
                      </Badge>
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
