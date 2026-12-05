"use client";

import * as React from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar, type TopbarNotification } from "@/components/layout/topbar";

interface ErpShellProps {
  children: React.ReactNode;
  notifications?: TopbarNotification[];
  organizationName?: string;
  userName?: string;
  userRole?: string;
}

export function ErpShell({
  children,
  notifications = [],
  organizationName = "Workspace Setup (Phase 2)",
  userName = "System Architect",
  userRole = "Pre-Auth Preview",
}: ErpShellProps) {
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <div className="flex min-h-screen bg-white text-slate-900">
      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((prev) => !prev)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />
      <div className="flex min-w-0 flex-1 flex-col bg-white">
        <Topbar
          onOpenMobileMenu={() => setMobileOpen(true)}
          notifications={notifications}
          organizationName={organizationName}
          userName={userName}
          userRole={userRole}
        />
        <main className="flex-1 bg-slate-50/40 p-4 sm:p-6">
          <div className="mx-auto max-w-[1440px] space-y-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
