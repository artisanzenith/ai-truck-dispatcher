import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { ArrowLeft, FileText } from "lucide-react";
import type { DocumentType } from "@/lib/types";

const typeLabel: Record<DocumentType, string> = {
  rate_confirmation: "Rate Confirmation",
  bol: "Bill of Lading",
  pod: "Proof of Delivery",
  insurance: "Insurance",
  permit: "Permit",
  invoice: "Invoice",
  other: "Other"
};

const entityLabel: Record<string, string> = {
  load: "Load",
  driver: "Driver",
  truck: "Truck",
  trailer: "Trailer",
  company: "Company",
  customer: "Customer",
  broker: "Broker"
};

export default function DocumentDetailPage({
  params
}: {
  params: { id: string };
}) {
  const doc = db.documents.find((d) => d.id === params.id);
  if (!doc) notFound();

  const uploader = db.users.find((u) => u.id === doc.uploadedBy);

  return (
    <AppShell>
      <Link
        href="/documents"
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to documents
      </Link>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-semibold text-slate-900">{doc.name}</h2>
          <Badge variant="info">{typeLabel[doc.type]}</Badge>
        </div>
        <Link
          href={`/documents/${doc.id}/edit`}
          className="rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-slate-700 hover:bg-surface-muted"
        >
          Edit
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Document Details" />
          <CardBody className="grid grid-cols-2 gap-4 text-sm">
            <Field label="Type" value={typeLabel[doc.type]} />
            <Field label="Linked to" value={entityLabel[doc.entityType] ?? doc.entityType} />
            <Field label="Entity ID" value={doc.entityId} />
            <Field label="Uploaded by" value={uploader?.name ?? "—"} />
            <Field label="Uploaded at" value={formatDate(doc.uploadedAt)} />
            <Field label="File" value={doc.fileUrl} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Notes" />
          <CardBody>
            <p className="text-sm text-slate-700">
              {doc.notes ?? "No notes"}
            </p>
          </CardBody>
        </Card>
      </div>

      <Card className="mt-5">
        <CardHeader title="Preview" />
        <CardBody>
          <a
            href={doc.fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-brand-700 hover:bg-surface-muted"
          >
            <FileText className="h-4 w-4" />
            Open document
          </a>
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