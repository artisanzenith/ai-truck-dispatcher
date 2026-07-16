import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody } from "@/components/ui/card";
import { db } from "@/lib/db";
import { ArrowLeft } from "lucide-react";
import { BrokerForm } from "../../broker-form";

export default function EditBrokerPage({
  params,
  searchParams
}: {
  params: { id: string };
  searchParams: { error?: string };
}) {
  const broker = db.brokers.find((b) => b.id === params.id);
  if (!broker) notFound();
  return (
    <AppShell>
      <Link
        href={`/brokers/${broker.id}`}
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to broker
      </Link>
      <h2 className="mb-5 text-xl font-semibold text-slate-900">Edit Broker</h2>
      <Card className="max-w-3xl">
        <CardBody>
          <BrokerForm broker={broker} action="update" error={searchParams.error} />
        </CardBody>
      </Card>
    </AppShell>
  );
}
