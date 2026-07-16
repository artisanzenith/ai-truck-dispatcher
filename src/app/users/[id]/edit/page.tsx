import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody } from "@/components/ui/card";
import { db } from "@/lib/db";
import { getCurrentUser, hasRole } from "@/lib/auth";
import { ArrowLeft } from "lucide-react";
import { UserForm } from "../../user-form";

export default function EditUserPage({
  params,
  searchParams
}: {
  params: { id: string };
  searchParams: { error?: string };
}) {
  const actor = getCurrentUser();
  if (!hasRole(actor, "company_admin")) {
    return (
      <AppShell>
        <p className="text-sm text-slate-500">Not authorized.</p>
      </AppShell>
    );
  }
  const user = db.users.find((u) => u.id === params.id);
  if (!user) notFound();
  return (
    <AppShell>
      <Link
        href="/users"
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to users
      </Link>
      <h2 className="mb-5 text-xl font-semibold text-slate-900">Edit User</h2>
      <Card className="max-w-xl">
        <CardBody>
          <UserForm user={user} action="update" error={searchParams.error} />
        </CardBody>
      </Card>
    </AppShell>
  );
}
