import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Badge, formatStatusLabel } from "@/components/ui/badge";
import { db } from "@/lib/db";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ArrowLeft, Receipt } from "lucide-react";
import type { InvoiceStatus } from "@/lib/types";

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

export default function InvoiceDetailPage({
  params
}: {
  params: { id: string };
}) {
  const invoice = db.invoices.find((i) => i.id === params.id);
  if (!invoice) notFound();

  const customer = db.customers.find((c) => c.id === invoice.customerId);
  const loads = db.loads.filter((l) => invoice.loadIds.includes(l.id));

  return (
    <AppShell>
      <Link
        href="/invoices"
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to invoices
      </Link>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-semibold text-slate-900">
            Invoice {invoice.invoiceNumber}
          </h2>
          <Badge variant={invoiceVariant(invoice.status)}>
            {formatStatusLabel(invoice.status)}
          </Badge>
        </div>
        <Link
          href={`/invoices/${invoice.id}/edit`}
          className="rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-slate-700 hover:bg-surface-muted"
        >
          Edit
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Invoice Details" />
          <CardBody className="grid grid-cols-2 gap-4 text-sm">
            <Field label="Customer" value={customer?.name ?? "—"} />
            <Field label="Amount" value={formatCurrency(invoice.amount)} />
            <Field label="Issue date" value={formatDate(invoice.issueDate)} />
            <Field label="Due date" value={formatDate(invoice.dueDate)} />
            <Field
              label="Paid date"
              value={invoice.paidDate ? formatDate(invoice.paidDate) : "—"}
            />
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Notes" />
          <CardBody>
            <p className="text-sm text-slate-700">
              {invoice.notes ?? "No notes"}
            </p>
          </CardBody>
        </Card>
      </div>

      <Card className="mt-5">
        <CardHeader title={`Loads (${loads.length})`} />
        <CardBody className="p-0">
          {loads.length === 0 ? (
            <p className="px-5 py-4 text-sm text-slate-500">No loads.</p>
          ) : (
            <table className="w-full text-sm">
              <tbody>
                {loads.map((l) => (
                  <tr key={l.id} className="border-b border-surface-border last:border-0">
                    <td className="px-5 py-3 font-medium text-brand-700">
                      <Link href={`/loads/${l.id}`}>{l.referenceNumber}</Link>
                    </td>
                    <td className="px-5 py-3 text-slate-500">
                      {l.commodity}
                    </td>
                    <td className="px-5 py-3 text-slate-500">
                      {formatDate(l.pickupDate ?? "")}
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