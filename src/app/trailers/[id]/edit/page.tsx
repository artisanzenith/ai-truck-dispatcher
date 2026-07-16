import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody } from "@/components/ui/card";
import { db } from "@/lib/db";
import { ArrowLeft } from "lucide-react";
import { TrailerForm } from "../../trailer-form";

export default function EditTrailerPage({
  params,
  searchParams
}: {
  params: { id: string };
  searchParams: { error?: string };
}) {
  const trailer = db.trailers.find((t) => t.id === params.id);
  if (!trailer) notFound();
  return (
    <AppShell>
      <Link
        href={`/trailers/${trailer.id}`}
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to trailer
      </Link>
      <h2 className="mb-5 text-xl font-semibold text-slate-900">Edit Trailer</h2>
      <Card className="max-w-3xl">
        <CardBody>
          <TrailerForm trailer={trailer} action="update" error={searchParams.error} />
        </CardBody>
      </Card>
    </AppShell>
  );
}
