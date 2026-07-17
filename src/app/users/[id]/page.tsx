import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { ArrowLeft, User as UserIcon } from "lucide-react";
import type { UserRole } from "@/lib/types";

const roleLabel: Record<UserRole, string> = {
  super_admin: "Super Admin",
  company_admin: "Company Admin",
  dispatcher: "Dispatcher",
  fleet_manager: "Fleet Manager",
  driver: "Driver"
};

const roleVariant: Record<UserRole, "brand" | "info" | "success" | "warning" | "danger"> = {
  super_admin: "danger",
  company_admin: "brand",
  dispatcher: "info",
  fleet_manager: "warning",
  driver: "success"
};

export default function UserDetailPage({
  params
}: {
  params: { id: string };
}) {
  const user = db.users.find((u) => u.id === params.id);
  if (!user) notFound();

  const loads = db.loads.filter((l) => l.driverId === user.id);
  const trips = db.trips.filter((t) => t.driverId === user.id);

  return (
    <AppShell>
      <Link
        href="/users"
        className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to users
      </Link>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-semibold text-slate-900">{user.name}</h2>
          <Badge variant={roleVariant[user.role]}>
            {roleLabel[user.role]}
          </Badge>
        </div>
        <Link
          href={`/users/${user.id}/edit`}
          className="rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-slate-700 hover:bg-surface-muted"
        >
          Edit
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="User Details" />
          <CardBody className="grid grid-cols-2 gap-4 text-sm">
            <Field label="Email" value={user.email} />
            <Field label="Phone" value={user.phone ?? "—"} />
            <Field label="Role" value={roleLabel[user.role]} />
            <Field label="Status" value={user.active ? "Active" : "Inactive"} />
            <Field label="Created" value={formatDate(user.createdAt)} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Account" />
          <CardBody className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Company</span>
              <span className="text-slate-800">{user.companyId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Password</span>
              <span className="text-slate-800">
                {user.passwordHash ? "••••••••" : "Not set"}
              </span>
            </div>
          </CardBody>
        </Card>
      </div>

      <Card className="mt-5">
        <CardHeader title={`Loads (${loads.length})`} />
        <CardBody className="p-0">
          {loads.length === 0 ? (
            <p className="px-5 py-4 text-sm text-slate-500">No loads yet.</p>
          ) : (
            <table className="w-full text-sm">
              <tbody>
                {loads.map((l) => (
                  <tr key={l.id} className="border-b border-surface-border last:border-0">
                    <td className="px-5 py-3 font-medium text-brand-700">
                      <Link href={`/loads/${l.id}`}>{l.referenceNumber}</Link>
                    </td>
                    <td className="px-5 py-3 text-slate-500">
                      {l.commodity}
                    </td>
                    <td className="px-5 py-3 text-slate-500">
                      {formatDate(l.pickupDate ?? "")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </CardBody>
      </Card>

      <Card className="mt-5">
        <CardHeader title={`Trips (${trips.length})`} />
        <CardBody className="p-0">
          {trips.length === 0 ? (
            <p className="px-5 py-4 text-sm text-slate-500">No trips yet.</p>
          ) : (
            <table className="w-full text-sm">
              <tbody>
                {trips.map((t) => (
                  <tr key={t.id} className="border-b border-surface-border last:border-0">
                    <td className="px-5 py-3 font-medium text-brand-700">
                      <Link href={`/trips/${t.id}`}>Trip {t.id}</Link>
                    </td>
                    <td className="px-5 py-3 text-slate-500">
                      {t.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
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