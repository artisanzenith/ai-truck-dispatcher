"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Truck as TruckIcon, Menu, X, Bot } from "lucide-react";
import { navGroups, navItems } from "@/components/nav-config";
import { cn } from "@/lib/utils";

function NavLinks({ onClick }: { onClick?: () => void }) {
  const pathname = usePathname();
  return navGroups.map((group) => (
    <div key={group} className="mb-4">
      <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
        {group}
      </p>
      <div className="space-y-1">
        {navItems
          .filter((i) => i.group === group)
          .map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClick}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-brand-50 text-brand-700"
                    : "text-slate-600 hover:bg-surface-muted"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
      </div>
    </div>
  ));
}

export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-surface-border bg-surface lg:flex">
      <div className="flex h-16 items-center gap-2 border-b border-surface-border px-5">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
          <TruckIcon className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm font-semibold text-slate-900">DispatchAI</p>
          <p className="text-[11px] text-slate-500">AI Truck Dispatcher</p>
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <NavLinks />
      </nav>
      <div className="border-t border-surface-border p-3">
        <div className="flex items-center gap-2 rounded-lg bg-brand-50 px-3 py-2 text-xs font-medium text-brand-700">
          <Bot className="h-4 w-4" />
          AI engine ready
        </div>
      </div>
    </aside>
  );
}

export function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-surface-muted lg:hidden"
        aria-label="Open navigation"
      >
        <Menu className="h-5 w-5" />
      </button>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-slate-900/40"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <aside className="absolute left-0 top-0 flex h-full w-64 flex-col border-r border-surface-border bg-surface">
            <div className="flex h-16 items-center justify-between border-b border-surface-border px-5">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
                  <TruckIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    DispatchAI
                  </p>
                  <p className="text-[11px] text-slate-500">
                    AI Truck Dispatcher
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-surface-muted"
                aria-label="Close navigation"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-3 py-4">
              <NavLinks onClick={() => setOpen(false)} />
            </nav>
            <div className="border-t border-surface-border p-3">
              <div className="flex items-center gap-2 rounded-lg bg-brand-50 px-3 py-2 text-xs font-medium text-brand-700">
                <Bot className="h-4 w-4" />
                AI engine ready
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
