import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { CustomerForm } from "../customer-form";

export default function NewCustomerPage({
  searchParams
}: {
  searchParams: { error?: string };
}) {
  return (
    <AppShell>
      <Link
        href="/customers"
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to customers
      </Link>
      <h2 className="mb-5 text-xl font-semibold text-slate-900">Add Party</h2>
      <Card className="max-w-3xl">
        <CardBody>
          <CustomerForm action="create" error={searchParams.error} />
        </CardBody>
      </Card>
    </AppShell>
  );
}
