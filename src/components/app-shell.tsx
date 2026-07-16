import Link from "next/link";
import { Bell, LogOut } from "lucide-react";
import { Sidebar, MobileNav } from "@/components/sidebar";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { logoutAction } from "@/app/login/logout";

function Topbar({
  companyName,
  companyMeta,
  unread,
  userName,
  userRole
}: {
  companyName: string;
  companyMeta: string;
  unread: number;
  userName: string;
  userRole: string;
}) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-surface-border bg-surface px-5">
      <div className="flex items-center gap-2">
        <MobileNav />
        <div>
          <h1 className="text-base font-semibold text-slate-900">
            {companyName}
          </h1>
          <p className="text-xs text-slate-500">{companyMeta}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Link
          href="/notifications"
          className="relative flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-surface-muted"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          {unread > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-semibold text-white">
              {unread}
            </span>
          )}
        </Link>
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-700">
            {userName
              .split(" ")
              .map((p) => p[0])
              .slice(0, 2)
              .join("")
              .toUpperCase()}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-slate-900">{userName}</p>
            <p className="text-[11px] text-slate-500">{userRole}</p>
          </div>
          <form action={logoutAction}>
            <button
              type="submit"
              className="ml-1 flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-surface-muted"
              aria-label="Log out"
              title="Log out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const company = db.company;
  const unread = db.notifications.filter((n) => !n.read).length;
  const user = getCurrentUser();
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar
          companyName={company.name}
          companyMeta={`${company.mcNumber} · ${company.city}, ${company.state}`}
          unread={unread}
          userName={user?.name ?? "Guest"}
          userRole={
            user
              ? user.role
                  .split("_")
                  .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                  .join(" ")
              : "—"
          }
        />
        <main id="main" className="flex-1 overflow-y-auto p-5">
          {children}
        </main>
      </div>
    </div>
  );
}
