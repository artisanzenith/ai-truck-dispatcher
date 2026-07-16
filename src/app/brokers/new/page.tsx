import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { BrokerForm } from "../broker-form";

export default function NewBrokerPage({
  searchParams
}: {
  searchParams: { error?: string };
}) {
  return (
    <AppShell>
      <Link
        href="/brokers"
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to brokers
      </Link>
      <h2 className="mb-5 text-xl font-semibold text-slate-900">Add Broker</h2>
      <Card className="max-w-3xl">
        <CardBody>
          <BrokerForm action="create" error={searchParams.error} />
        </CardBody>
      </Card>
    </AppShell>
  );
}
