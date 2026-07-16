import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody } from "@/components/ui/card";
import { db } from "@/lib/db";
import { ArrowLeft } from "lucide-react";
import { DriverForm } from "../../driver-form";

export default function EditDriverPage({
  params,
  searchParams
}: {
  params: { id: string };
  searchParams: { error?: string };
}) {
  const driver = db.drivers.find((d) => d.id === params.id);
  if (!driver) notFound();
  return (
    <AppShell>
      <Link
        href={`/drivers/${driver.id}`}
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to driver
      </Link>
      <h2 className="mb-5 text-xl font-semibold text-slate-900">Edit Driver</h2>
      <Card className="max-w-3xl">
        <CardBody>
          <DriverForm driver={driver} action="update" error={searchParams.error} />
        </CardBody>
      </Card>
    </AppShell>
  );
}
