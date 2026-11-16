import type { SOSEventStatus } from "@/types/sos";

export interface SOSStatusBadgeProps {
  status: SOSEventStatus;
  className?: string;
  showPulse?: boolean;
  showDot?: boolean;
}

const STATUS_CONFIG: Record<
  SOSEventStatus,
  { label: string; bg: string; text: string; dot: string }
> = {
  active: {
    label: "Active Distress",
    bg: "bg-[#E83F5D]/10 border border-[#E83F5D]/30",
    text: "text-[#E83F5D]",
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
};

export function SOSStatusBadge({
  status,
  className = "",
  showPulse = true,
  showDot = true,
}: SOSStatusBadgeProps) {
  const cfg = STATUS_CONFIG[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold font-urbanist ${cfg.bg} ${cfg.text} ${className}`}
    >
      {showDot ? (
        <span className="relative flex h-2 w-2">
          {status === "active" && showPulse && (
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E83F5D] opacity-75" />
          )}
          <span
            className={`relative inline-flex rounded-full h-2 w-2 ${cfg.dot}`}
          />
        </span>
      ) : null}
      <span>{cfg.label}</span>
    </span>
  );
}

export default SOSStatusBadge;
