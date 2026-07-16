import { AppShell } from "@/components/app-shell";
import { ModuleShell } from "@/components/module-shell";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { Building2, Bell, UserCog } from "lucide-react";

export default function SettingsPage() {
  const company = db.company;
  return (
    <AppShell>
      <ModuleShell
        title="Settings"
        description="Company profile, notifications, and preferences."
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Company Profile"
            subtitle="Legal and contact details"
            action={<Building2 className="h-4 w-4 text-slate-400" />}
          />
          <CardBody className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Company Name" value={company.name} />
            <Field label="DOT Number" value={company.dotNumber ?? "—"} />
            <Field label="MC Number" value={company.mcNumber ?? "—"} />
            <Field label="Phone" value={company.phone} />
            <Field label="Email" value={company.email} />
            <Field
              label="Address"
              value={`${company.address}, ${company.city}, ${company.state} ${company.zip}`}
            />
            <Field label="Created" value={formatDate(company.createdAt)} />
          </CardBody>
        </Card>

        <div className="space-y-5">
          <Card>
            <CardHeader
              title="Notifications"
              action={<Bell className="h-4 w-4 text-slate-400" />}
            />
            <CardBody className="space-y-3 text-sm">
              <Toggle label="In-app alerts" on />
              <Toggle label="Email notifications" on={false} />
              <Toggle label="SMS alerts" on={false} />
              <Toggle label="Push notifications" on={false} />
            </CardBody>
          </Card>
          <Card>
            <CardHeader
              title="Team"
              subtitle={`${db.users.length} users`}
              action={<UserCog className="h-4 w-4 text-slate-400" />}
            />
            <CardBody className="space-y-2 text-sm">
              {db.users.map((u) => (
                <div key={u.id} className="flex justify-between">
                  <span className="text-slate-600">{u.name}</span>
                  <span className="text-xs capitalize text-slate-400">
                    {u.role.replace("_", " ")}
                  </span>
                </div>
              ))}
            </CardBody>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-0.5 text-sm font-medium text-slate-900">{value}</p>
    </div>
  );
}

function Toggle({ label, on }: { label: string; on?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-600">{label}</span>
      <span
        className={`relative h-5 w-9 rounded-full transition-colors ${
          on ? "bg-brand-600" : "bg-slate-200"
        }`}
      >
        <span
          className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${
            on ? "left-4" : "left-0.5"
          }`}
        />
      </span>
    </div>
  );
}
