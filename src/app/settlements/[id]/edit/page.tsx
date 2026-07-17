import Link from "next/link";
import { db } from "@/lib/db";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { SettlementForm } from "../../settlement-form";

export default async function EditSettlementPage({
  params
}: {
  params: { id: string };
}) {
  const settlement = db.settlements.find((s) => s.id === params.id);
  if (!settlement) {
    return <p className="text-center py-10">Settlement not found</p>;
  }
  return (
    <AppShell>
      <Link
        href="/settlements"
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to settlements
      </Link>
      <Card>
        <CardBody>
          <SettlementForm settlement={settlement} />
        </CardBody>
      </Card>
    </AppShell>
  );
}