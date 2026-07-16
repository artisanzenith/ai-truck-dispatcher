import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { ModuleShell } from "@/components/module-shell";
import { Card, CardBody } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { db } from "@/lib/db";
import { formatStatusLabel } from "@/lib/utils";
import type { PartyType } from "@/lib/types";
import { Building2, MapPin } from "lucide-react";

const partyVariant: Record<
  PartyType,
  "brand" | "info" | "success"
> = {
  shipper: "brand",
  receiver: "info",
  customer: "success"
};

const partyLabel: Record<PartyType, string> = {
  shipper: "Shipper",
  receiver: "Receiver",
  customer: "Customer"
};

export default function CustomersPage() {
  const customers = db.customers;
  return (
    <AppShell>
      <ModuleShell
        title="Customers & Shippers"
        description="Manage shippers, receivers, and customer relationships."
        actionHref="/customers/new"
        actionLabel="Add Party"
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {customers.map((c) => (
          <Link key={c.id} href={`/customers/${c.id}`} className="block">
            <Card>
              <CardBody>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 text-brand-700">
                    <Building2 className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-medium text-slate-900">{c.name}</p>
                    <p className="text-xs text-slate-500">
                      {c.contactName ?? "—"}
                    </p>
                  </div>
                </div>
                <Badge variant={partyVariant[c.partyType]}>
                  {partyLabel[c.partyType]}
                </Badge>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-xs text-slate-500">Email</dt>
                  <dd className="text-slate-800">{c.email ?? "—"}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Phone</dt>
                  <dd className="text-slate-800">{c.phone ?? "—"}</dd>
                </div>
              </dl>
              {(c.city || c.state) && (
                <p className="mt-3 flex items-center gap-1 text-xs text-slate-500">
                  <MapPin className="h-3.5 w-3.5" />
                  {c.address ? `${c.address}, ` : ""}
                  {c.city ?? ""}
                  {c.state ? `, ${c.state}` : ""} {c.zip ?? ""}
                </p>
              )}
              {c.notes && (
                <p className="mt-2 text-xs text-slate-500">{c.notes}</p>
              )}
              </CardBody>
            </Card>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
