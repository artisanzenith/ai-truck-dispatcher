import { AppShell } from "@/components/app-shell";
import { ModuleShell } from "@/components/module-shell";
import { Card, CardBody } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/stat-card";
import { db } from "@/lib/db";
import { getCurrentUser, hasRole } from "@/lib/auth";
import type { UserRole } from "@/lib/types";
import { UserRowActions } from "./user-row-actions";

const roleLabel: Record<UserRole, string> = {
  super_admin: "Super Admin",
  company_admin: "Company Admin",
  dispatcher: "Dispatcher",
  fleet_manager: "Fleet Manager",
  driver: "Driver"
};

function roleVariant(
  role: UserRole
): "brand" | "success" | "info" | "warning" | "default" {
  switch (role) {
    case "super_admin":
      return "brand";
    case "company_admin":
      return "success";
    case "dispatcher":
      return "info";
    case "fleet_manager":
      return "warning";
    default:
      return "default";
  }
}

export default function UsersPage() {
  const users = db.users;
  const canManage = hasRole(getCurrentUser(), "company_admin");
  return (
    <AppShell>
      <ModuleShell
        title="User Management"
        description="Team members and role-based access control."
        actionHref={canManage ? "/users/new" : undefined}
        actionLabel="Invite User"
      />
      <Card>
        <CardBody className="p-0">
          <table className="w-full text-sm">
            <thead className="border-b border-surface-border text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Name</th>
                <th className="px-5 py-3">Email</th>
                <th className="px-5 py-3">Role</th>
                <th className="px-5 py-3">Status</th>
                {canManage && <th className="px-5 py-3" />}
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr
                  key={u.id}
                  className="border-b border-surface-border last:border-0 hover:bg-surface-muted"
                >
                  <td className="px-5 py-3">
                    <span className="flex items-center gap-3 font-medium text-slate-900">
                      <Avatar name={u.name} className="h-8 w-8" />
                      {u.name}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-slate-600">{u.email}</td>
                  <td className="px-5 py-3">
                    <Badge variant={roleVariant(u.role)}>
                      {roleLabel[u.role]}
                    </Badge>
                  </td>
                  <td className="px-5 py-3">
                    <Badge variant={u.active ? "success" : "danger"}>
                      {u.active ? "Active" : "Inactive"}
                    </Badge>
                  </td>
                  {canManage && (
                    <td className="px-5 py-3 text-right">
                      <UserRowActions id={u.id} canManage={canManage} />
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </CardBody>
      </Card>
    </AppShell>
  );
}
