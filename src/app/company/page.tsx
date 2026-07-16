import { AppShell } from "@/components/app-shell";
import { ModuleShell } from "@/components/module-shell";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { db } from "@/lib/db";
import { getCurrentUser, hasRole } from "@/lib/auth";
import { Building2 } from "lucide-react";
import { CompanyForm } from "./company-form";

export default function CompanyPage({
  searchParams
}: {
  searchParams: { error?: string; saved?: string };
}) {
  const canManage = hasRole(getCurrentUser(), "company_admin");
  const company = db.company;
  return (
    <AppShell>
      <ModuleShell
        title="Company"
        description="Legal identity and contact details for your carrier."
      />
      {searchParams.error && (
        <div className="mb-4 rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {searchParams.error}
        </div>
      )}
      {searchParams.saved && (
        <div className="mb-4 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          Company profile saved.
        </div>
      )}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Company Profile"
            subtitle="Edited by company admins"
            action={<Building2 className="h-4 w-4 text-slate-400" />}
          />
          <CardBody>
            {canManage ? (
              <CompanyForm company={company} />
            ) : (
              <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-slate-500">Name</dt>
                  <dd className="font-medium text-slate-900">{company.name}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">MC Number</dt>
                  <dd className="font-medium text-slate-900">
                    {company.mcNumber}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">DOT Number</dt>
                  <dd className="font-medium text-slate-900">
                    {company.dotNumber}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Phone</dt>
                  <dd className="font-medium text-slate-900">{company.phone}</dd>
                </div>
              </dl>
            )}
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Quick stats" />
          <CardBody className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Users</span>
              <span className="font-medium text-slate-900">
                {db.users.length}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Drivers</span>
              <span className="font-medium text-slate-900">
                {db.drivers.length}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Trucks</span>
              <span className="font-medium text-slate-900">
                {db.trucks.length}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Loads</span>
              <span className="font-medium text-slate-900">
                {db.loads.length}
              </span>
            </div>
          </CardBody>
        </Card>
      </div>
    </AppShell>
  );
}
