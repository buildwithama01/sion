import React from "react";
import type { SafeBandStatus } from "@/types/safeband";

export interface DeviceStatusBadgeProps {
  status: SafeBandStatus;
  className?: string;
}

const STATUS_CONFIG: Record<
  SafeBandStatus,
  { label: string; bg: string; text: string; dot: string }
> = {
  connected: {
    label: "Online & Synced",
    bg: "bg-emerald-50 border border-emerald-200",
    text: "text-emerald-700",
    dot: "bg-emerald-600",
  },
  disconnected: {
    label: "Offline",
    bg: "bg-slate-100 border border-slate-200",
    text: "text-slate-600",
    dot: "bg-slate-400",
  },
  low_battery: {
    label: "Low Battery",
    bg: "bg-amber-50 border border-amber-200",
    text: "text-amber-700",
    dot: "bg-amber-500",
  },
  sos_triggered: {
    label: "SOS Active Distress",
    bg: "bg-rose-50 border border-rose-200",
    text: "text-rose-700",
    dot: "bg-[#E83F5D]",
  },
  unpaired: {
    label: "Unassigned / Stock",
    bg: "bg-violet-50 border border-violet-200",
    text: "text-[#51439A]",
    dot: "bg-[#51439A]",
  },
};

export function DeviceStatusBadge({
  status,
  className = "",
}: DeviceStatusBadgeProps) {
  const cfg = STATUS_CONFIG[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${cfg.bg} ${cfg.text} ${className} font-urbanist`}
    >
      <span>{cfg.label}</span>
    </span>
  );
}

export default DeviceStatusBadge;
