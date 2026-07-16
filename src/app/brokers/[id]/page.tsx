import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { db } from "@/lib/db";
import { formatCurrency } from "@/lib/utils";
import { ArrowLeft, Star } from "lucide-react";

export default function BrokerDetailPage({
  params
}: {
  params: { id: string };
}) {
  const broker = db.brokers.find((b) => b.id === params.id);
  if (!broker) notFound();
  const loads = db.loads.filter((l) => l.brokerId === broker.id);

  return (
    <AppShell>
      <Link
        href="/brokers"
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to brokers
      </Link>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-slate-900">{broker.name}</h2>
        <Link
          href={`/brokers/${broker.id}/edit`}
          className="rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-slate-700 hover:bg-surface-muted"
        >
          Edit
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Contact & Terms" />
          <CardBody className="grid grid-cols-2 gap-4 text-sm">
            <Field label="MC Number" value={broker.mcNumber ?? "—"} />
            <Field label="Primary contact" value={broker.primaryContact ?? "—"} />
            <Field label="Email" value={broker.email ?? "—"} />
            <Field label="Phone" value={broker.phone ?? "—"} />
            <Field label="Factoring" value={broker.factoringCompany ?? "—"} />
            <Field
              label="Credit limit"
              value={broker.creditLimit != null ? formatCurrency(broker.creditLimit) : "—"}
            />
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Rating" />
          <CardBody className="text-center">
            {broker.rating != null ? (
              <p className="text-3xl font-semibold text-amber-600">
                {broker.rating.toFixed(1)}
                <span className="text-base text-slate-400"> / 5</span>
              </p>
            ) : (
              <p className="text-sm text-slate-400">No rating</p>
            )}
            {broker.rating != null && (
              <Star className="mx-auto mt-2 h-6 w-6 fill-amber-500 text-amber-500" />
            )}
          </CardBody>
        </Card>
      </div>

      <Card className="mt-5">
        <CardHeader title="Loads from this broker" />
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
