
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Users,
  LifeBuoy,
  FileText,
  Bell,
  Plug,
  Settings,
  MessageSquare,
  LogOut,
  Server,
} from "lucide-react";
import AppLogo from "./app-logo";
import { cn } from "@/lib/utils";
import { UserNav } from "./user-nav";

const navItems = [
  { href: "/admin/dashboard", icon: Home, label: "Dashboard" },
  { href: "/admin/clients", icon: Users, label: "Clients" },
  { href: "/admin/support", icon: LifeBuoy, label: "Support & Tickets" },
  { href: "/admin/reports", icon: FileText, label: "System Reports" },
  { href: "/admin/logs", icon: Server, label: "System Logs" },
  { href: "/admin/announcements", icon: Bell, label: "Announcements" },
  { href: "/admin/integrations", icon: Plug, label: "Integrations" },
  { href: "/admin/settings", icon: Settings, label: "Platform Settings" },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r bg-background sm:flex">
        <nav className="flex flex-col items-center gap-4 px-2 sm:py-4">
            <Link
            href="/admin/dashboard"
            className="group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:h-8 md:w-8 md:text-base"
            >
                <AppLogo />
                <span className="sr-only">StockFlow Admin</span>
            </Link>

            {navItems.map((item) => (
                 <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8",
                        (pathname === item.href || (item.href !== "/admin/dashboard" && pathname.startsWith(item.href))) && "bg-accent text-accent-foreground"
                    )}
                    >
                    <item.icon className="h-5 w-5" />
                    <span className="sr-only">{item.label}</span>
                </Link>
            ))}
        </nav>
        <nav className="mt-auto flex flex-col items-center gap-4 px-2 sm:py-4">
             <Link
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8"
                >
                <MessageSquare className="h-5 w-5" />
                <span className="sr-only">Live System Chat</span>
            </Link>
            <UserNav />
        </nav>
    </aside>
  );
}

    