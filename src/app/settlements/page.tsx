import { AppShell } from "@/components/app-shell";
import { ModuleShell } from "@/components/module-shell";
import { Card, CardBody } from "@/components/ui/card";
import { Badge, formatStatusLabel } from "@/components/ui/badge";
import { db } from "@/lib/db";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { SettlementStatus } from "@/lib/types";
import { Wallet } from "lucide-react";

function settlementVariant(
  status: SettlementStatus
): "default" | "success" | "warning" {
  return status === "paid" ? "success" : status === "pending" ? "warning" : "default";
}

export default function SettlementsPage() {
  const settlements = [...db.settlements].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
  return (
    <AppShell>
      <ModuleShell
        title="Driver Settlements"
        description="Calculate driver pay from completed loads. Payroll integrations planned."
        actionHref="/settlements/new"
        actionLabel="New Settlement"
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {settlements.map((s) => {
          const driver = db.drivers.find((d) => d.id === s.driverId);
          return (
            <Card key={s.id}>
              <CardBody>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Wallet className="h-4 w-4 text-brand-600" />
                    <p className="font-medium text-slate-900">
                      {driver
                        ? `${driver.firstName} ${driver.lastName}`
                        : "Driver"}
                    </p>
                  </div>
                  <Badge variant={settlementVariant(s.status)}>
                    {formatStatusLabel(s.status)}
                  </Badge>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  Period: {formatDate(s.periodStart)} – {formatDate(s.periodEnd)}
                </p>
                <div className="mt-4 space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Gross</span>
                    <span className="text-slate-800">
                      {formatCurrency(s.totalGross)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Deductions</span>
                    <span className="text-slate-800">
                      -{formatCurrency(s.totalDeductions)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-surface-border pt-2 font-semibold text-slate-900">
                    <span>Net Pay</span>
                    <span>{formatCurrency(s.totalNet)}</span>
                  </div>
                </div>
                <p className="mt-3 text-xs text-slate-400">
                  {s.lines.length} load(s) · Paid{" "}
                  {s.paidDate ? formatDate(s.paidDate) : "pending"}
                </p>
              </CardBody>
            </Card>
          );
        })}
      </div>
    </AppShell>
  );
}
