import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { DocumentForm } from "../document-form";

export default function NewDocumentPage({
  searchParams
}: {
  searchParams: { error?: string };
}) {
  return (
    <AppShell>
      <Link
        href="/documents"
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to documents
      </Link>
      <h2 className="mb-5 text-xl font-semibold text-slate-900">Upload Document</h2>
      <Card className="max-w-xl">
        <CardBody>
          <DocumentForm error={searchParams.error} />
        </CardBody>
      </Card>
    </AppShell>
  );
}