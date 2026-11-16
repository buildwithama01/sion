import { StatusBadge } from "@/components/common/StatusBadge";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

export type ReportStatus = "submitted" | "investigating" | "resolved";

export interface ReportRowData {
  id: string;
  trackingId: string;
  category: string;
  summary: string;
  location: string;
  status: ReportStatus;
  evidenceCount: number;
  timeAgo: string;
}

const MOCK_REPORTS: ReportRowData[] = [
  {
    id: "rep-1",
    trackingId: "#SN-8492",
    category: "Road Hazard",
    summary: "Large open pothole causing vehicle tire damage near bus terminal",
    location: "Civic Bus Station, Victoria Island",
    status: "investigating",
    evidenceCount: 3,
    timeAgo: "42m ago",
  },
  {
    id: "rep-2",
    trackingId: "#SN-8491",
    category: "Fire Outbreak",
    summary: "Smoke visible from storage warehouse on Industrial Avenue",
    location: "Industrial Ave, Apapa",
    status: "submitted",
    evidenceCount: 2,
    timeAgo: "1h ago",
  },
  {
    id: "rep-3",
    trackingId: "#SN-8488",
    category: "Security Threat",
    summary: "Suspicious vehicle parked outside gated estate",
    location: "Lekki Phase 1, Lekki",
    status: "resolved",
    evidenceCount: 1,
    timeAgo: "3h ago",
  },
];

export interface RecentReportsProps {
  reports?: ReportRowData[];
}

export function RecentReports({ reports = MOCK_REPORTS }: RecentReportsProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4">
        <div>
          <h2 className="text-base font-bold text-[#142B45] font-sans">
            Recent Reports
          </h2>
        </div>
        <Link
          href="/reports"
          className="text-xs font-semibold text-[#51439A] hover:underline flex items-center gap-1"
        >
          View all <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Rows */}
      <ul className="divide-y divide-[#F1F5F9]">
        {reports.map((report) => (
          <li key={report.id}>
            <Link
              href={`/reports?selected=${encodeURIComponent(report.id)}`}
              className="flex items-center gap-3 px-5 py-3.5 hover:bg-[#F7F9FC] transition-colors group"
            >
              {/* Category Badge & Track ID */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[11px] font-semibold text-[#51439A] font-urbanist">
                    {report.category}
                  </span>
                </div>
                <p className="text-sm text-[#142B45] font-medium leading-snug truncate">
                  {report.summary}
                </p>
              </div>

              {/* Right Side: status */}
              <div className="shrink-0">
                <StatusBadge variant={report.status} />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RecentReports;
