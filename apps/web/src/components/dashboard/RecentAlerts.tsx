import { StatusBadge } from "@/components/common/StatusBadge";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

export type AlertSeverity = "critical" | "warning" | "info";

export interface AlertRowData {
  id: string;
  title: string;
  severity: AlertSeverity;
  category: string;
  location: string;
  timeAgo: string;
  status: "active" | "contained" | "resolved";
}

const MOCK_ALERTS: AlertRowData[] = [
  {
    id: "alert-1",
    title: "Armed incident reported near Commercial Avenue",
    severity: "critical",
    category: "Security Threat",
    location: "Commercial Ave & 4th St, Victoria Island",
    timeAgo: "6m ago",
    status: "active",
  },
  {
    id: "alert-2",
    title: "Downed power line causing heavy traffic backup",
    severity: "warning",
    category: "Infrastructure Hazard",
    location: "Ring Road Overpass, Victoria Island",
    timeAgo: "24m ago",
    status: "active",
  },
  {
    id: "alert-3",
    title: "Flash flooding advisory for low-lying coastal roads",
    severity: "info",
    category: "Weather & Flood",
    location: "Ozumba Mbadiwe & Ahmadu Bello Way",
    timeAgo: "1h ago",
    status: "active",
  },
];

const SEVERITY_STYLES: Record<
  AlertSeverity,
  { dot: string; text: string; bg: string }
> = {
  critical: {
    dot: "bg-[#E83F5D]",
    text: "text-[#E83F5D]",
    bg: "bg-[#E83F5D]/10",
  },
  warning: { dot: "bg-amber-500", text: "text-amber-700", bg: "bg-amber-50" },
  info: { dot: "bg-blue-500", text: "text-blue-700", bg: "bg-blue-50" },
};

export interface RecentAlertsProps {
  alerts?: AlertRowData[];
}

export function RecentAlerts({ alerts = MOCK_ALERTS }: RecentAlertsProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4">
        <div>
          <h2 className="text-base font-bold text-[#142B45] font-sans">
            Active Alerts
          </h2>
        </div>
        <Link
          href="/alerts"
          className="text-xs font-semibold text-[#51439A] hover:underline flex items-center gap-1"
        >
          View all <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Rows */}
      <ul className="divide-y divide-[#F1F5F9]">
        {alerts.map((alert) => {
          const sev = SEVERITY_STYLES[alert.severity];
          return (
            <li key={alert.id}>
              <Link
                href={`/alerts/${alert.id}`}
                className="flex items-start gap-3 px-5 py-3.5 hover:bg-[#F7F9FC] transition-colors group"
              >
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wide ${sev.text} font-urbanist`}
                    >
                      {alert.severity}
                    </span>
                  </div>
                  <p className="text-sm text-[#142B45] font-medium leading-snug line-clamp-2">
                    {alert.title}
                  </p>
                </div>

                {/* Right side */}
                <div className="shrink-0">
                  <StatusBadge variant={alert.status} />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default RecentAlerts;
