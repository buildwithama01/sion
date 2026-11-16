import React from "react";

export type BadgeVariant =
  | "submitted"
  | "investigating"
  | "resolved"
  | "critical"
  | "warning"
  | "info"
  | "active"
  | "contained"
  | "connected"
  | "disconnected"
  | "pending";

const VARIANT_MAP: Record<
  BadgeVariant,
  { bg: string; text: string; dot: string; label: string }
> = {
  submitted:    { bg: "bg-orange-100",  text: "text-orange-700",  dot: "bg-orange-500",  label: "Submitted" },
  investigating:{ bg: "bg-violet-100", text: "text-violet-700",  dot: "bg-[#51439A]",   label: "Investigating" },
  resolved:     { bg: "bg-green-100",  text: "text-green-700",   dot: "bg-green-500",   label: "Resolved" },
  critical:     { bg: "bg-red-100",    text: "text-red-700",     dot: "bg-[#E83F5D]",   label: "Critical" },
  warning:      { bg: "bg-amber-100",  text: "text-amber-700",   dot: "bg-amber-500",   label: "Warning" },
  info:         { bg: "bg-blue-100",   text: "text-blue-700",    dot: "bg-blue-500",    label: "Info" },
  active:       { bg: "bg-red-100",    text: "text-red-700",     dot: "bg-[#E83F5D]",   label: "Active" },
  contained:    { bg: "bg-amber-100",  text: "text-amber-700",   dot: "bg-amber-500",   label: "Contained" },
  connected:    { bg: "bg-green-100",  text: "text-green-700",   dot: "bg-green-500",   label: "Connected" },
  disconnected: { bg: "bg-slate-100",  text: "text-slate-600",   dot: "bg-slate-400",   label: "Disconnected" },
  pending:      { bg: "bg-orange-100", text: "text-orange-700",  dot: "bg-orange-500",  label: "Pending" },
};

export interface StatusBadgeProps {
  variant: BadgeVariant;
  label?: string;
  showDot?: boolean;
  className?: string;
}

export function StatusBadge({
  variant,
  label,
  showDot = true,
  className = "",
}: StatusBadgeProps) {
  const cfg = VARIANT_MAP[variant];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold font-urbanist ${cfg.bg} ${cfg.text} ${className}`}
    >
      {label ?? cfg.label}
    </span>
  );
}

export default StatusBadge;
