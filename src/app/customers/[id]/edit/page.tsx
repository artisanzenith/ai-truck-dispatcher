import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody } from "@/components/ui/card";
import { db } from "@/lib/db";
import { ArrowLeft } from "lucide-react";
import { CustomerForm } from "../../customer-form";

export default function EditCustomerPage({
  params,
  searchParams
}: {
  params: { id: string };
  searchParams: { error?: string };
}) {
  const customer = db.customers.find((c) => c.id === params.id);
  if (!customer) notFound();
  return (
    <AppShell>
      <Link
        href={`/customers/${customer.id}`}
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to party
      </Link>
      <h2 className="mb-5 text-xl font-semibold text-slate-900">Edit Party</h2>
      <Card className="max-w-3xl">
        <CardBody>
          <CustomerForm customer={customer} action="update" error={searchParams.error} />
        </CardBody>
      </Card>
    </AppShell>
  );
}
