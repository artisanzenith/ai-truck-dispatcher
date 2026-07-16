import {
  LayoutDashboard,
  Users,
  Truck,
  Building2,
  Package,
  ClipboardList,
  Route,
  FileText,
  Receipt,
  Wallet,
  BarChart3,
  Bell,
  Settings,
  Bot,
  UserCog
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  group: string;
}

export const navItems: NavItem[] = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard, group: "Overview" },
  { label: "Dispatch Board", href: "/dispatch", icon: ClipboardList, group: "Operations" },
  { label: "Loads", href: "/loads", icon: Package, group: "Operations" },
  { label: "Trips", href: "/trips", icon: Route, group: "Operations" },
  { label: "Drivers", href: "/drivers", icon: Users, group: "Fleet" },
  { label: "Trucks", href: "/trucks", icon: Truck, group: "Fleet" },
  { label: "Trailers", href: "/trailers", icon: Truck, group: "Fleet" },
  { label: "Brokers", href: "/brokers", icon: Building2, group: "Network" },
  { label: "Customers", href: "/customers", icon: UserCog, group: "Network" },
  { label: "Documents", href: "/documents", icon: FileText, group: "Admin" },
  { label: "Invoices", href: "/invoices", icon: Receipt, group: "Admin" },
  { label: "Settlements", href: "/settlements", icon: Wallet, group: "Admin" },
  { label: "Reports", href: "/reports", icon: BarChart3, group: "Admin" },
  { label: "Company", href: "/company", icon: Building2, group: "Admin" },
  { label: "Notifications", href: "/notifications", icon: Bell, group: "Admin" },
  { label: "AI Assistant", href: "/ai", icon: Bot, group: "Admin" },
  { label: "Settings", href: "/settings", icon: Settings, group: "Admin" }
];

export const navGroups = Array.from(
  new Set(navItems.map((i) => i.group))
);
