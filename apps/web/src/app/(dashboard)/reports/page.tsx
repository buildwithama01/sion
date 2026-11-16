"use client";

import { AppButton } from "@/components/common/AppButton";
import { useComingSoon } from "@/components/common/Modal";
import {
  SearchFilterBar,
  type SearchFilterOption,
} from "@/components/common/SearchFilterBar";
import { ReportDetailPanel } from "@/components/reports/ReportDetails";
import { ReportsTable } from "@/components/reports/ReportsTable";
import { ReportStatusCard } from "@/components/reports/ReportStatusCard";
import {
  InvestigationCaseDetails,
  MOCK_REPORTS,
  ReportData,
  ReportStatus,
  type InvestigationLogEntry,
} from "@/types/report";
import { Download, Plus } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";

type ReportFilterOption = "all" | ReportStatus;

const REPORT_FILTER_OPTIONS: readonly SearchFilterOption<ReportFilterOption>[] =
  [
    { label: "All Reports", value: "all" },
    {
      label: "Submitted",
      value: "submitted",
      activeClassName: "bg-[#F0783C] text-white",
    },
    {
      label: "Investigating",
      value: "investigating",
      activeClassName: "bg-[#51439A] text-white",
    },
    {
      label: "Resolved",
      value: "resolved",
      activeClassName: "bg-green-600 text-white",
    },
  ];

function ReportsPageContent() {
  const showComingSoon = useComingSoon();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [reports, setReports] = useState<ReportData[]>(MOCK_REPORTS);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<ReportFilterOption>("all");
  const [selectedReport, setSelectedReport] = useState<ReportData | null>(
    () =>
      reports.find((report) => report.id === searchParams.get("selected")) ??
      null,
  );

  // Status Counts
  const counts = useMemo(() => {
    return {
      all: reports.length,
      submitted: reports.filter((r) => r.status === "submitted").length,
      investigating: reports.filter((r) => r.status === "investigating").length,
      resolved: reports.filter((r) => r.status === "resolved").length,
    };
  }, [reports]);

  // Filtered List
  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      if (filter !== "all" && report.status !== filter) {
        return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase().trim();
        const matchesTracking = report.trackingId.toLowerCase().includes(q);
        const matchesCategory = report.category.toLowerCase().includes(q);
        const matchesSummary = report.summary.toLowerCase().includes(q);
        const matchesLocation = report.location.toLowerCase().includes(q);
        return (
          matchesTracking ||
          matchesCategory ||
          matchesSummary ||
          matchesLocation
        );
      }
      return true;
    });
  }, [reports, filter, search]);

  // Handle status transition
  const handleStatusChange = (id: string, newStatus: ReportStatus) => {
    setReports((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r)),
    );
    if (selectedReport && selectedReport.id === id) {
      setSelectedReport((prev) =>
        prev ? { ...prev, status: newStatus } : null,
      );
    }
  };

  const handleStartInvestigation = (
    id: string,
    investigationCase: InvestigationCaseDetails,
    initialUpdate: string,
  ) => {
    const now = new Date().toISOString();
    const logEntries: InvestigationLogEntry[] = [
      {
        id: `${id}-${Date.now()}-started`,
        message: `Investigation opened. Case type: ${investigationCase.caseType}. Priority: ${investigationCase.priority}. Field team: ${investigationCase.fieldTeam}.`,
        author: "Super Admin",
        createdAt: now,
      },
    ];
    const optionalMessage = initialUpdate.trim();
    if (optionalMessage) {
      logEntries.push({
        id: `${id}-${Date.now()}-update`,
        message: optionalMessage,
        author: "Super Admin",
        createdAt: now,
      });
    }

    const updateReport = (report: ReportData): ReportData =>
      report.id === id
        ? {
            ...report,
            status: "investigating",
            investigationCase,
            investigationLog: [
              ...(report.investigationLog ?? []),
              ...logEntries,
            ],
          }
        : report;

    setReports((current) => current.map(updateReport));
    setSelectedReport((current) => (current ? updateReport(current) : null));
  };

  const handleAddInvestigationLog = (id: string, message: string) => {
    const entry: InvestigationLogEntry = {
      id: `${id}-${Date.now()}`,
      message,
      author: "Super Admin",
      createdAt: new Date().toISOString(),
    };

    setReports((prev) =>
      prev.map((report) =>
        report.id === id
          ? {
              ...report,
              investigationLog: [...(report.investigationLog ?? []), entry],
            }
          : report,
      ),
    );
    setSelectedReport((prev) =>
      prev?.id === id
        ? {
            ...prev,
            investigationLog: [...(prev.investigationLog ?? []), entry],
          }
        : prev,
    );
  };

  return (
    <div className="max-w-[1500px] mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#142B45] font-sans tracking-tight">
            Reports Management
          </h1>
          <p className="text-sm text-[#64748B] mt-0.5">
            Track, examine evidence, and progress reported incidents across the
            city.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <AppButton
            variant="secondary"
            size="sm"
            leftIcon={<Download className="w-4 h-4" />}
            onClick={() =>
              showComingSoon("Report ledger export is coming soon.")
            }
          >
            Export Ledger
          </AppButton>
          <Link href="/alerts/create">
            <AppButton
              variant="primary"
              size="sm"
              leftIcon={<Plus className="w-4 h-4" />}
              className="!shadow-none rounded-full"
            >
              Broadcast Alert
            </AppButton>
          </Link>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <ReportStatusCard
          title="Total Feed"
          value={counts.all}
          label="All"
          color="#51439A"
        />
        <ReportStatusCard
          title="New Submissions"
          value={counts.submitted}
          label="Queue"
          color="#F0783C"
        />
        <ReportStatusCard
          title="Investigating"
          value={counts.investigating}
          label="Active"
          color="#51439A"
        />
        <ReportStatusCard
          title="Resolved Cases"
          value={counts.resolved}
          label="Done"
          color="#16A34A"
        />
      </div>

      {/* Filter & Search Bar */}
      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        filter={filter}
        onFilterChange={setFilter}
        options={REPORT_FILTER_OPTIONS}
        placeholder="Search by tracking ID, category, summary, or location..."
      />

      {/* Full-width Table */}
      <div className="w-full">
        <ReportsTable
          reports={filteredReports}
          selectedId={selectedReport?.id}
          onSelect={(rep) => setSelectedReport(rep)}
        />
      </div>

      {/* Slide-over Overlay from the Right */}
      <ReportDetailPanel
        report={selectedReport}
        isOpen={Boolean(selectedReport)}
        onClose={() => {
          setSelectedReport(null);
          router.replace("/reports", { scroll: false });
        }}
        onStatusChange={handleStatusChange}
        onStartInvestigation={handleStartInvestigation}
        onAddInvestigationLog={handleAddInvestigationLog}
      />
    </div>
  );
}

export default function ReportsPage() {
  return (
    <Suspense fallback={null}>
      <ReportsPageContent />
    </Suspense>
  );
}
