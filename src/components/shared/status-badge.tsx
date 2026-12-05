import * as React from "react";
import { Badge, type BadgeProps } from "@/components/ui/badge";

const STATUS_VARIANTS: Record<string, BadgeProps["variant"]> = {
  ACTIVE: "success",
  PAID: "success",
  FULFILLED: "success",
  RECEIVED: "success",
  WON: "success",
  COMPLETED: "success",
  APPROVED: "success",
  CONFIRMED: "info",
  ORDERED: "info",
  CONTACTED: "info",
  QUALIFIED: "info",
  IN_PROGRESS: "info",
  PROCESSING: "info",
  PROPOSAL: "info",
  PARTIALLY_PAID: "warning",
  PARTIALLY_RECEIVED: "warning",
  PENDING: "warning",
  LOW_STOCK: "warning",
  OPEN: "warning",
  DRAFT: "neutral",
  NEW: "neutral",
  INACTIVE: "neutral",
  ARCHIVED: "neutral",
  CANCELLED: "danger",
  REJECTED: "danger",
  OVERDUE: "danger",
  OUT_OF_STOCK: "danger",
  LOST: "danger",
};

interface StatusBadgeProps {
  status: string;
  label?: string;
}

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const normalized = status.toUpperCase().replace(/\s+/g, "_");
  const variant = STATUS_VARIANTS[normalized] ?? "neutral";
  const displayText =
    label ??
    normalized
      .toLowerCase()
      .split("_")
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ");

  return <Badge variant={variant}>{displayText}</Badge>;
}
