import React from "react";
import type { UserStatus, UserRole } from "@/types/user";

export interface UserStatusBadgeProps {
  status?: UserStatus;
  role?: UserRole;
  className?: string;
}

const STATUS_CONFIG: Record<
  UserStatus,
  { label: string; bg: string; text: string; dot: string }
> = {
  active: {
    label: "Active",
    bg: "bg-emerald-50 border border-emerald-200",
    text: "text-emerald-700",
    dot: "bg-emerald-600",
  },
  suspended: {
    label: "Suspended",
    bg: "bg-rose-50 border border-rose-200",
    text: "text-rose-700",
    dot: "bg-[#E83F5D]",
  },
  pending_verification: {
    label: "Pending",
    bg: "bg-amber-50 border border-amber-200",
    text: "text-amber-700",
    dot: "bg-amber-500",
  },
};

const ROLE_CONFIG: Record<
  UserRole,
  { label: string; bg: string; text: string }
> = {
  citizen: {
    label: "Citizen",
    bg: "bg-slate-100",
    text: "text-slate-700",
  },
  verified_responder: {
    label: "Field Responder",
    bg: "bg-[#51439A]/10",
    text: "text-[#51439A]",
  },
  warden: {
    label: "District Warden",
    bg: "bg-blue-100",
    text: "text-blue-800",
  },
};

export function UserStatusBadge({
  status,
  role,
  className = "",
}: UserStatusBadgeProps) {
  if (role) {
    const cfg = ROLE_CONFIG[role];
    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold ${cfg.bg} ${cfg.text} ${className}`}
      >
        {cfg.label}
      </span>
    );
  }

  if (status) {
    const cfg = STATUS_CONFIG[status];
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

export default UserStatusBadge;
