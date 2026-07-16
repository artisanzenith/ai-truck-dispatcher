import { AppShell } from "@/components/app-shell";
import { ModuleShell } from "@/components/module-shell";
import { Card, CardBody } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { db } from "@/lib/db";
import { formatDateTime } from "@/lib/utils";
import type { NotificationType } from "@/lib/types";
import {
  Bell,
  Package,
  AlertTriangle,
  FileText,
  DollarSign,
  Bot,
  Settings as SettingsIcon
} from "lucide-react";

const typeMeta: Record<
  NotificationType,
  { icon: React.ComponentType<{ className?: string }>; color: string }
> = {
  load_assigned: { icon: Package, color: "text-brand-600 bg-brand-100" },
  delivery_due: { icon: AlertTriangle, color: "text-amber-600 bg-amber-100" },
  document_uploaded: { icon: FileText, color: "text-sky-600 bg-sky-100" },
  invoice_paid: { icon: DollarSign, color: "text-emerald-600 bg-emerald-100" },
  compliance: { icon: AlertTriangle, color: "text-rose-600 bg-rose-100" },
  ai_insight: { icon: Bot, color: "text-violet-600 bg-violet-100" },
  system: { icon: SettingsIcon, color: "text-slate-600 bg-slate-100" }
};

export default function NotificationsPage() {
  const notifications = [...db.notifications].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
  return (
    <AppShell>
      <ModuleShell
        title="Notifications"
        description="In-app alerts for dispatch, compliance, and payments."
      />
      <div className="space-y-3">
        {notifications.map((n) => {
          const meta = typeMeta[n.type];
          const Icon = meta.icon;
          return (
            <Card key={n.id}>
              <CardBody className="flex items-start gap-3">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${meta.color}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-slate-900">
                      {n.title}
                    </p>
                    {!n.read && <Badge variant="brand">New</Badge>}
                  </div>
                  <p className="mt-0.5 text-sm text-slate-500">{n.message}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    {formatDateTime(n.createdAt)}
                  </p>
                </div>
              </CardBody>
            </Card>
          );
        })}
      </div>
    </AppShell>
  );
}
