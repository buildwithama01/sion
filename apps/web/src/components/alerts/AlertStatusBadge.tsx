import type { AlertSeverity, AlertStatus } from "@/types/alert";

export interface AlertStatusBadgeProps {
  status?: AlertStatus;
  severity?: AlertSeverity;
  className?: string;
}

const SEVERITY_CONFIG: Record<
  AlertSeverity,
  { label: string; bg: string; text: string; dot: string }
> = {
  critical: {
    label: "Critical",
    bg: "bg-[#E83F5D]/10 border border-[#E83F5D]/30",
    text: "text-[#E83F5D]",
    dot: "bg-[#E83F5D]",
  },
  warning: {
    label: "Warning",
    bg: "bg-amber-50 border border-amber-200",
    text: "text-amber-700",
    dot: "bg-amber-500",
  },
  info: {
    label: "Advisory",
    bg: "bg-blue-50 border border-blue-200",
    text: "text-blue-700",
    dot: "bg-blue-500",
  },
};

const STATUS_CONFIG: Record<
  AlertStatus,
  { label: string; bg: string; text: string; dot: string }
> = {
  active: {
    label: "Active",
    bg: "bg-red-50 border border-red-200",
    text: "text-red-700",
    dot: "bg-[#E83F5D]",
  },
  contained: {
    label: "Contained",
    bg: "bg-amber-50 border border-amber-200",
    text: "text-amber-700",
    dot: "bg-amber-500",
  },
  resolved: {
    label: "Resolved",
    bg: "bg-green-50 border border-green-200",
    text: "text-green-700",
    dot: "bg-green-600",
  },
  draft: {
    label: "Draft",
    bg: "bg-slate-100 border border-slate-200",
    text: "text-slate-600",
    dot: "bg-slate-400",
  },
  retracted: {
    label: "Retracted",
    bg: "bg-purple-50 border border-purple-200",
    text: "text-purple-700",
    dot: "bg-[#51439A]",
  },
};

export function AlertStatusBadge({
  status,
  severity,
  className = "",
}: AlertStatusBadgeProps) {
  if (severity) {
    const cfg = SEVERITY_CONFIG[severity];
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${cfg.text} ${className}`}
      >
        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${cfg.dot}`} />
        <span>{cfg.label}</span>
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

export default AlertStatusBadge;
