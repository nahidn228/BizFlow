"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Building,
  ChevronRight,
  Menu,
  Settings,
  Sparkles,
  User,
} from "lucide-react";
import { findNavItemByPath } from "@/lib/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

export interface TopbarNotification {
  id: string;
  title: string;
  message: string;
  createdAt: string;
}

interface TopbarProps {
  onOpenMobileMenu: () => void;
  notifications: TopbarNotification[];
  organizationName: string;
  userName: string;
  userRole: string;
}

export function Topbar({
  onOpenMobileMenu,
  notifications,
  organizationName,
  userName,
  userRole,
}: TopbarProps) {
  const pathname = usePathname();
  const activeNav = findNavItemByPath(pathname);

  const segments = React.useMemo(() => {
    if (pathname === "/") {
      return [{ label: "Dashboard", href: "/" }];
    }
    const parts = pathname.split("/").filter(Boolean);
    return parts.map((segment, index) => {
      const href = "/" + parts.slice(0, index + 1).join("/");
      const matched = index === 0 ? activeNav?.title : undefined;
      const label =
        matched ??
        segment
          .split("-")
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(" ");
      return { label, href };
    });
  }, [pathname, activeNav]);

  return (
    <header className="no-print sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
      {/* Left: mobile menu + breadcrumbs */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50 lg:hidden cursor-pointer"
        >
          <Menu className="h-4 w-4" />
        </button>

        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm min-w-0">
          <Link
            href="/"
            className="hidden text-slate-500 hover:text-slate-900 sm:inline"
          >
            BizFlow
          </Link>
          {segments.map((seg, idx) => (
            <React.Fragment key={seg.href}>
              <ChevronRight className="hidden h-3.5 w-3.5 shrink-0 text-slate-400 sm:inline" />
              <Link
                href={seg.href}
                className={
                  idx === segments.length - 1
                    ? "truncate font-medium text-slate-900"
                    : "truncate text-slate-500 hover:text-slate-900"
                }
              >
                {seg.label}
              </Link>
            </React.Fragment>
          ))}
        </nav>
      </div>

      {/* Right: org indicator, notifications, user profile menu */}
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="hidden items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 md:flex">
          <Building className="h-3.5 w-3.5 text-slate-500" />
          <span>{organizationName}</span>
        </div>

        {/* Notification Centre */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Notification centre"
              className="relative inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
            >
              <Bell className="h-4 w-4" />
              {notifications.length > 0 ? (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-semibold text-white">
                  {notifications.length}
                </span>
              ) : null}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel className="flex items-center justify-between">
              <span>Notifications</span>
              <Badge variant="neutral">{notifications.length}</Badge>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {notifications.length === 0 ? (
              <div className="px-3 py-5 text-center text-xs text-slate-500">
                No notifications yet. Low-stock alerts, overdue invoices, and
                workflow updates will appear here once Phase 2 database records
                are active.
              </div>
            ) : (
              notifications.map((n) => (
                <DropdownMenuItem
                  key={n.id}
                  className="flex flex-col items-start gap-0.5 py-2"
                >
                  <span className="text-xs font-medium text-slate-900">
                    {n.title}
                  </span>
                  <span className="text-xs text-slate-500">{n.message}</span>
                </DropdownMenuItem>
              ))
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User Profile Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="User profile menu"
              className="flex items-center gap-2 rounded-md border border-slate-200 bg-white px-2 py-1 text-left hover:bg-slate-50 cursor-pointer"
            >
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
                <User className="h-3.5 w-3.5" />
              </div>
              <div className="hidden leading-tight sm:block">
                <p className="text-xs font-medium text-slate-900">{userName}</p>
                <p className="text-[10px] text-slate-500">{userRole}</p>
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-slate-900">
                  {userName}
                </p>
                <p className="text-[11px] font-normal text-slate-500">
                  {organizationName} · {userRole}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/settings" className="flex w-full items-center gap-2">
                <Settings className="h-3.5 w-3.5 text-slate-500" />
                <span>Organization & Settings</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/assistant" className="flex w-full items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-slate-500" />
                <span>AI Business Assistant</span>
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
