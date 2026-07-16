import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { ModuleShell } from "@/components/module-shell";
import { Card, CardBody } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { db } from "@/lib/db";
import { formatCurrency } from "@/lib/utils";
import { Star } from "lucide-react";

export default function BrokersPage() {
  const brokers = db.brokers;
  return (
    <AppShell>
      <ModuleShell
        title="Brokers"
        description="Manage broker relationships, contacts, and credit."
        actionHref="/brokers/new"
        actionLabel="Add Broker"
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {brokers.map((b) => (
          <Link key={b.id} href={`/brokers/${b.id}`} className="block">
            <Card>
              <CardBody>
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium text-slate-900">{b.name}</p>
                  <p className="text-xs text-slate-500">
                    {b.mcNumber ?? "—"}
                    {b.primaryContact ? ` · ${b.primaryContact}` : ""}
                  </p>
                </div>
                {b.rating != null && (
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-amber-600">
                    <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                    {b.rating.toFixed(1)}
                  </span>
                )}
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-xs text-slate-500">Email</dt>
                  <dd className="text-slate-800">{b.email ?? "—"}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Phone</dt>
                  <dd className="text-slate-800">{b.phone ?? "—"}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Factoring</dt>
                  <dd className="text-slate-800">
                    {b.factoringCompany ?? "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Credit Limit</dt>
                  <dd className="text-slate-800">
                    {b.creditLimit != null
                      ? formatCurrency(b.creditLimit)
                      : "—"}
                  </dd>
                </div>
              </dl>
              {b.notes && (
                <p className="mt-3 rounded-lg bg-surface-muted px-3 py-2 text-xs text-slate-500">
                  {b.notes}
                </p>
              )}
              </CardBody>
            </Card>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
