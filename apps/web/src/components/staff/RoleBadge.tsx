import React from "react";
import type { StaffRole, StaffStatus } from "@/types/admin";

export interface RoleBadgeProps {
  role?: StaffRole;
  status?: StaffStatus;
  className?: string;
}

const ROLE_STYLES: Record<
  StaffRole,
  { label: string; bg: string; text: string; dot: string }
> = {
  "Admin": {
    label: "Admin",
    bg: "bg-[#51439A]/10 border border-[#51439A]/20",
    text: "text-[#51439A]",
    dot: "bg-[#51439A]",
  },
  "Emergency Dispatcher": {
    label: "Dispatcher",
    bg: "bg-rose-50 border border-rose-200",
    text: "text-[#E83F5D]",
    dot: "bg-[#E83F5D]",
  },
  "Incident Investigator": {
    label: "Investigator",
    bg: "bg-amber-50 border border-amber-200",
    text: "text-amber-800",
    dot: "bg-[#F0783C]",
  },
  "Safety Analyst": {
    label: "Analyst",
    bg: "bg-blue-50 border border-blue-200",
    text: "text-blue-800",
    dot: "bg-blue-600",
  },
};

const STATUS_STYLES: Record<
  StaffStatus,
  { label: string; bg: string; text: string; dot: string }
> = {
  active: {
    label: "Active",
    bg: "bg-emerald-50 border border-emerald-200",
    text: "text-emerald-700",
    dot: "bg-emerald-600",
  },
  invited: {
    label: "Pending",
    bg: "bg-blue-50 border border-blue-200",
    text: "text-blue-700",
    dot: "bg-blue-500",
  },
  suspended: {
    label: "Suspended",
    bg: "bg-rose-50 border border-rose-200",
    text: "text-rose-700",
    dot: "bg-[#E83F5D]",
  },
};

export function RoleBadge({ role, status, className = "" }: RoleBadgeProps) {
  if (role) {
    const cfg = ROLE_STYLES[role];
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold ${cfg.bg} ${cfg.text} ${className} font-urbanist`}
      >
        <span>{cfg.label}</span>
      </span>
    );
  }

  if (status) {
    const cfg = STATUS_STYLES[status];
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${cfg.bg} ${cfg.text} ${className} font-urbanist`}
      >
        <span>{cfg.label}</span>
      </span>
    );
  }

  return null;
}

export default RoleBadge;
