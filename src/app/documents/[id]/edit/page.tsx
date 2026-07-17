import Link from "next/link";
import { db } from "@/lib/db";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { DocumentForm } from "../../document-form";

export default async function EditDocumentPage({
  params
}: {
  params: { id: string };
}) {
  const doc = db.documents.find((d) => d.id === params.id);
  if (!doc) {
    return <p className="text-center py-10">Document not found</p>;
  }
  return (
    <AppShell>
      <Link
        href="/documents"
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to documents
      </Link>
      <Card>
        <CardBody>
          <DocumentForm document={doc} />
        </CardBody>
      </Card>
    </AppShell>
  );
}