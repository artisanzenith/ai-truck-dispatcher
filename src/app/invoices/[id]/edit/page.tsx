import Link from "next/link";
import { db } from "@/lib/db";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { InvoiceForm } from "../../invoice-form";

export default async function EditInvoicePage({
  params
}: {
  params: { id: string };
}) {
  const invoice = db.invoices.find((i) => i.id === params.id);
  if (!invoice) {
    return <p className="text-center py-10">Invoice not found</p>;
  }
  return (
    <AppShell>
      <Link
        href="/invoices"
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to invoices
      </Link>
      <Card>
        <CardBody>
          <InvoiceForm invoice={invoice} />
        </CardBody>
      </Card>
    </AppShell>
  );
}