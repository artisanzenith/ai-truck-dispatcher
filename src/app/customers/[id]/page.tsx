import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { db } from "@/lib/db";
import { ArrowLeft, MapPin } from "lucide-react";
import type { PartyType } from "@/lib/types";

const partyLabel: Record<PartyType, string> = {
  shipper: "Shipper",
  receiver: "Receiver",
  customer: "Customer"
};

export default function CustomerDetailPage({
  params
}: {
  params: { id: string };
}) {
  const customer = db.customers.find((c) => c.id === params.id);
  if (!customer) notFound();
  const loads = db.loads.filter(
    (l) => l.customerId === customer.id || l.stops.some((s) => s.customerId === customer.id)
  );

  return (
    <AppShell>
      <Link
        href="/customers"
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to customers
      </Link>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-semibold text-slate-900">{customer.name}</h2>
          <Badge variant="brand">{partyLabel[customer.partyType]}</Badge>
        </div>
        <Link
          href={`/customers/${customer.id}/edit`}
          className="rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-slate-700 hover:bg-surface-muted"
        >
          Edit
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Contact" />
          <CardBody className="grid grid-cols-2 gap-4 text-sm">
            <Field label="Contact" value={customer.contactName ?? "—"} />
            <Field label="Email" value={customer.email ?? "—"} />
            <Field label="Phone" value={customer.phone ?? "—"} />
            <Field label="State" value={customer.state ?? "—"} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Address" />
          <CardBody>
            <p className="flex items-start gap-2 text-sm text-slate-600">
              <MapPin className="mt-0.5 h-4 w-4 text-slate-400" />
              {customer.address ? `${customer.address}, ` : ""}
              {customer.city ?? ""}
              {customer.state ? `, ${customer.state}` : ""} {customer.zip ?? ""}
            </p>
          </CardBody>
        </Card>
      </div>

      <Card className="mt-5">
        <CardHeader title="Related loads" />
        <CardBody className="p-0">
          {loads.length === 0 ? (
            <p className="px-5 py-4 text-sm text-slate-500">No loads yet.</p>
          ) : (
            <table className="w-full text-sm">
              <tbody>
                {loads.map((l) => (
                  <tr key={l.id} className="border-b border-surface-border last:border-0">
                    <td className="px-5 py-3 font-medium text-brand-700">
                      <Link href={`/loads/${l.id}`}>{l.referenceNumber}</Link>
                    </td>
                    <td className="px-5 py-3 text-slate-500">{l.commodity}</td>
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
