import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Badge, formatStatusLabel } from "@/components/ui/badge";
import { db } from "@/lib/db";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ArrowLeft, Wallet } from "lucide-react";
import type { SettlementStatus } from "@/lib/types";

function settlementVariant(
  status: SettlementStatus
): "default" | "success" | "warning" {
  return status === "paid" ? "success" : status === "pending" ? "warning" : "default";
}

export default function SettlementDetailPage({
  params
}: {
  params: { id: string };
}) {
  const settlement = db.settlements.find((s) => s.id === params.id);
  if (!settlement) notFound();

  const driver = db.drivers.find((d) => d.id === settlement.driverId);

  return (
    <AppShell>
      <Link
        href="/settlements"
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to settlements
      </Link>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-semibold text-slate-900">
            {driver
              ? `${driver.firstName} ${driver.lastName}`
              : "Settlement"}
          </h2>
          <Badge variant={settlementVariant(settlement.status)}>
            {formatStatusLabel(settlement.status)}
          </Badge>
        </div>
        <Link
          href={`/settlements/${settlement.id}/edit`}
          className="rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-slate-700 hover:bg-surface-muted"
        >
          Edit
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Settlement Details" />
          <CardBody className="grid grid-cols-2 gap-4 text-sm">
            <Field label="Driver" value={driver ? `${driver.firstName} ${driver.lastName}` : "—"} />
            <Field label="Period start" value={formatDate(settlement.periodStart)} />
            <Field label="Period end" value={formatDate(settlement.periodEnd)} />
            <Field label="Paid date" value={settlement.paidDate ? formatDate(settlement.paidDate) : "—"} />
            <Field label="Gross pay" value={formatCurrency(settlement.totalGross)} />
            <Field label="Deductions" value={formatCurrency(settlement.totalDeductions)} />
            <Field label="Net pay" value={formatCurrency(settlement.totalNet)} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Summary" />
          <CardBody className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Loads</span>
              <span className="text-slate-800">{settlement.lines.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Total miles</span>
              <span className="text-slate-800">
                {settlement.lines.reduce((sum, line) => sum + line.miles, 0).toLocaleString()}
              </span>
            </div>
          </CardBody>
        </Card>
      </div>

      <Card className="mt-5">
        <CardHeader title="Load Lines" />
        <CardBody className="p-0">
          {settlement.lines.length === 0 ? (
            <p className="px-5 py-4 text-sm text-slate-500">No load lines.</p>
          ) : (
            <table className="w-full text-sm">
              <thead className="border-b border-surface-border text-left text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3">Load</th>
                  <th className="px-5 py-3">Reference</th>
                  <th className="px-5 py-3">Gross Pay</th>
                  <th className="px-5 py-3">Miles</th>
                  <th className="px-5 py-3">Rate/mi</th>
                  <th className="px-5 py-3">Deductions</th>
                </tr>
              </thead>
              <tbody>
                {settlement.lines.map((line, idx) => (
                  <tr key={idx} className="border-b border-surface-border last:border-0">
                    <td className="px-5 py-3 font-medium text-brand-700">
                      <Link href={`/loads/${line.loadId}`}>Load {idx + 1}</Link>
                    </td>
                    <td className="px-5 py-3 text-slate-500">{line.referenceNumber}</td>
                    <td className="px-5 py-3 text-slate-800">{formatCurrency(line.grossPay)}</td>
                    <td className="px-5 py-3 text-slate-800">{line.miles.toLocaleString()}</td>
                    <td className="px-5 py-3 text-slate-800">{formatCurrency(line.payRatePerMile)}</td>
                    <td className="px-5 py-3 text-slate-800">{formatCurrency(line.deductions)}</td>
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