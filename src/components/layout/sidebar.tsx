"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight, Layers, X } from "lucide-react";
import { ERP_NAVIGATION } from "@/lib/navigation";
import { NavIcon } from "@/components/layout/nav-icon";
import { cn } from "@/lib/utils";

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const pathname = usePathname();

  const renderNavContent = (isCompact: boolean) => (
    <div className="flex h-full flex-col bg-[#0F172A] text-slate-200 select-none">
      {/* Brand header */}
      <div className="flex h-14 items-center justify-between border-b border-slate-800 px-3.5">
        <Link
          href="/"
          onClick={onCloseMobile}
          className="flex items-center gap-2.5 overflow-hidden"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-blue-600 text-white">
            <Layers className="h-4 w-4" />
          </div>
          {!isCompact ? (
            <div className="flex flex-col leading-none">
              <span className="text-sm font-semibold tracking-tight text-white">
                BizFlow
              </span>
              <span className="text-[11px] text-slate-400">Enterprise ERP</span>
            </div>
          ) : null}
        </Link>

        {/* Desktop collapse toggle */}
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={isCompact ? "Expand sidebar" : "Collapse sidebar"}
          className="hidden h-7 w-7 items-center justify-center rounded-md text-slate-400 hover:bg-slate-800 hover:text-white lg:inline-flex cursor-pointer"
        >
          {isCompact ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </button>

        {/* Mobile close button */}
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation"
          className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Navigation groups */}
      <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-5">
        {ERP_NAVIGATION.map((group) => (
          <div key={group.label} className="space-y-1">
            {!isCompact ? (
              <p className="px-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400/80">
                {group.label}
              </p>
            ) : null}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onCloseMobile}
                      title={isCompact ? item.title : undefined}
                      className={cn(
                        "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors",
                        active
                          ? "bg-blue-600/20 text-white border border-blue-500/30"
                          : "text-slate-300 hover:bg-slate-800/80 hover:text-white border border-transparent",
                        isCompact && "justify-center px-2"
                      )}
                    >
                      <NavIcon
                        name={item.icon}
                        className={cn(
                          "h-4 w-4 shrink-0",
                          active ? "text-blue-400" : "text-slate-400"
                        )}
                      />
                      {!isCompact ? (
                        <span className="truncate">{item.title}</span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer status */}
      <div className="border-t border-slate-800 px-3 py-2.5">
        {!isCompact ? (
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>Phase 1 Shell</span>
            <span className="rounded bg-slate-800 px-1.5 py-0.5 text-slate-300">
              v0.1
            </span>
          </div>
        ) : (
          <div className="text-center text-[10px] text-slate-400">v0.1</div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={cn(
          "no-print hidden shrink-0 border-r border-slate-800 transition-all duration-200 lg:block",
          collapsed ? "w-16" : "w-64"
        )}
      >
        {renderNavContent(collapsed)}
      </aside>

      {/* Mobile drawer overlay */}
      {mobileOpen ? (
        <div className="no-print fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/50"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-64 max-w-[85vw] shadow-xl">
            {renderNavContent(false)}
          </aside>
        </div>
      ) : null}
    </>
  );
}
