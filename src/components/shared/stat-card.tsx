import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: React.ReactNode;
  tone?: "default" | "info" | "success" | "warning" | "danger";
  href?: string;
  className?: string;
}

const TONE_CLASSES: Record<NonNullable<StatCardProps["tone"]>, string> = {
  default: "bg-slate-100 text-slate-700",
  info: "bg-blue-50 text-blue-700",
  success: "bg-emerald-50 text-emerald-700",
  warning: "bg-amber-50 text-amber-700",
  danger: "bg-red-50 text-red-700",
};

export function StatCard({
  title,
  value,
  subtitle,
  icon,
  tone = "default",
  href,
  className,
}: StatCardProps) {
  const body = (
    <Card
      className={cn(
        "transition-colors",
        href && "hover:border-slate-300 hover:bg-slate-50/40",
        className
      )}
    >
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1.5 min-w-0">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              {title}
            </p>
            <p className="text-2xl font-semibold tracking-tight text-slate-900 tabular-nums truncate">
              {value}
            </p>
          </div>
          <div
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-md",
              TONE_CLASSES[tone]
            )}
          >
            {icon}
          </div>
        </div>
        {subtitle || href ? (
          <div className="mt-3 flex items-center justify-between gap-2 text-xs text-slate-500">
            <span className="truncate">{subtitle}</span>
            {href ? (
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            ) : null}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );

  if (href) {
    return (
      <Link href={href} className="block focus:outline-none">
        {body}
      </Link>
    );
  }

  return body;
}
