import React from "react";
import type { DeliveryStatus } from "@/types/notification";

export interface DeliveryStatusBadgeProps {
  status: DeliveryStatus;
  className?: string;
}

const STATUS_CONFIG: Record<
  DeliveryStatus,
  { label: string; bg: string; text: string; dot: string }
> = {
  delivered: {
    label: "Delivered",
    bg: "bg-emerald-50 border border-emerald-200",
    text: "text-emerald-700",
    dot: "bg-emerald-600",
  },
  sent: {
    label: "In Transit",
    bg: "bg-blue-50 border border-blue-200",
    text: "text-blue-700",
    dot: "bg-blue-600",
  },
  failed: {
    label: "Partial",
    bg: "bg-rose-50 border border-rose-200",
    text: "text-rose-700",
    dot: "bg-[#E83F5D]",
  },
  pending: {
    label: "Queued",
    bg: "bg-amber-50 border border-amber-200",
    text: "text-amber-700",
    dot: "bg-amber-500",
  },
};

export function DeliveryStatusBadge({
  status,
  className = "",
}: DeliveryStatusBadgeProps) {
  const cfg = STATUS_CONFIG[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${cfg.bg} ${cfg.text} ${className} font-urbanist`}
    >
      <span>{cfg.label}</span>
    </span>
  );
}

export default DeliveryStatusBadge;
