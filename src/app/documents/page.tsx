import { AppShell } from "@/components/app-shell";
import { ModuleShell } from "@/components/module-shell";
import { Card, CardBody } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import type { DocumentType } from "@/lib/types";
import { FileText, Download, Trash2 } from "lucide-react";
import { deleteDocumentAction } from "./actions";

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

export default function DocumentsPage() {
  const docs = [...db.documents].sort((a, b) =>
    b.uploadedAt.localeCompare(a.uploadedAt)
  );
  return (
    <AppShell>
      <ModuleShell
        title="Documents"
        description="Central repository for rate cons, BOLs, PODs, insurance, and permits."
        actionHref="/documents/new"
        actionLabel="Upload Document"
      />
      <Card>
        <CardBody className="p-0">
          <table className="w-full text-sm">
            <thead className="border-b border-surface-border text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Name</th>
                <th className="px-5 py-3">Type</th>
                <th className="px-5 py-3">Linked To</th>
                <th className="px-5 py-3">Uploaded</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {docs.map((d) => (
                <tr
                  key={d.id}
                  className="border-b border-surface-border last:border-0 hover:bg-surface-muted"
                >
                  <td className="px-5 py-3">
                    <span className="flex items-center gap-2 font-medium text-slate-900">
                      <FileText className="h-4 w-4 text-slate-400" />
                      {d.name}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <Badge variant="info">{typeLabel[d.type]}</Badge>
                  </td>
                  <td className="px-5 py-3 text-slate-600">
                    {entityLabel[d.entityType] ?? d.entityType}
                  </td>
                  <td className="px-5 py-3 text-slate-500">
                    {formatDate(d.uploadedAt)}
                  </td>
<td className="px-5 py-3 text-right">
                  <a href={d.fileUrl} className="text-sm font-medium text-brand-600 hover:underline" download>
                    <Download className="h-3.5 w-3.5" />
                  </a>
                  <form action={deleteDocumentAction} className="mt-2">
                    <input type="hidden" name="id" value={d.id} />
                    <button type="submit" className="text-sm font-medium text-rose-600 hover:underline">
                      Delete
                    </button>
                  </form>
                </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardBody>
      </Card>
    </AppShell>
  );
}
