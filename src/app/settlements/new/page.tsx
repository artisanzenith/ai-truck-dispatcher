import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { SettlementForm } from "../settlement-form";

export default function NewSettlementPage() {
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
          <SettlementForm />
        </CardBody>
      </Card>
    </AppShell>
  );
}