import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { getCurrentUser, hasRole } from "@/lib/auth";
import { UserForm } from "../user-form";

export default function NewUserPage({
  searchParams
}: {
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
  return (
    <AppShell>
      <Link
        href="/users"
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to users
      </Link>
      <h2 className="mb-5 text-xl font-semibold text-slate-900">Invite User</h2>
      <Card className="max-w-xl">
        <CardBody>
          <UserForm action="create" error={searchParams.error} />
        </CardBody>
      </Card>
    </AppShell>
  );
}
