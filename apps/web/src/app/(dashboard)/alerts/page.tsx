"use client";

import { AlertDetails } from "@/components/alerts/AlertDetails";
import { AlertsTable } from "@/components/alerts/AlertsTable";
import { AppButton } from "@/components/common/AppButton";
import { useComingSoon } from "@/components/common/Modal";
import {
  SearchFilterBar,
  type SearchFilterOption,
} from "@/components/common/SearchFilterBar";
import { ReportStatusCard } from "@/components/reports/ReportStatusCard";
import {
  AlertData,
  AlertSeverity,
  AlertStatus,
  AlertTimelineItem,
  MOCK_ALERTS,
} from "@/types/alert";
import {
  AlertTriangle,
  Bell,
  Download,
  Plus,
  Radio,
  ShieldAlert,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

type AlertFilterOption = "all" | AlertSeverity;

const ALERT_FILTER_OPTIONS: readonly SearchFilterOption<AlertFilterOption>[] = [
  { label: "All Severities", value: "all" },
  {
    label: "Critical",
    value: "critical",
    activeClassName: "bg-[#E83F5D] text-white",
  },
  {
    label: "Warnings",
    value: "warning",
    activeClassName: "bg-[#F0783C] text-white",
  },
  {
    label: "Advisories",
    value: "info",
    activeClassName: "bg-blue-600 text-white",
  },
];

export default function AlertsPage() {
  const showComingSoon = useComingSoon();
  const [alerts, setAlerts] = useState<AlertData[]>(MOCK_ALERTS);
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] =
    useState<AlertFilterOption>("all");
  const [selectedAlert, setSelectedAlert] = useState<AlertData | null>(null);

  // Quick Counts
  const counts = useMemo(() => {
    return {
      all: alerts.length,
      critical: alerts.filter((a) => a.severity === "critical").length,
      warning: alerts.filter((a) => a.severity === "warning").length,
      info: alerts.filter((a) => a.severity === "info").length,
      active: alerts.filter((a) => a.status === "active").length,
    };
  }, [alerts]);

  // Filtering
  const filteredAlerts = useMemo(() => {
    return alerts.filter((item) => {
      if (severityFilter !== "all" && item.severity !== severityFilter) {
        return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase().trim();
        return (
          item.title.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.location.toLowerCase().includes(q) ||
          (item.trackingId && item.trackingId.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [alerts, severityFilter, search]);

  const handleStatusChange = (id: string, newStatus: AlertStatus) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: newStatus } : a)),
    );
    if (selectedAlert && selectedAlert.id === id) {
      setSelectedAlert((prev) =>
        prev ? { ...prev, status: newStatus } : null,
      );
    }
  };

  const handleAddResponseUpdate = (
    id: string,
    update: Omit<AlertTimelineItem, "id">,
  ) => {
    const newUpdate: AlertTimelineItem = {
      ...update,
      id: `${id}-update-${Date.now()}`,
    };

    setAlerts((previousAlerts) =>
      previousAlerts.map((item) =>
        item.id === id
          ? { ...item, updates: [newUpdate, ...(item.updates ?? [])] }
          : item,
      ),
    );
    setSelectedAlert((previousAlert) =>
      previousAlert?.id === id
        ? {
            ...previousAlert,
            updates: [newUpdate, ...(previousAlert.updates ?? [])],
          }
        : previousAlert,
    );
  };

  return (
    <div className="max-w-[1500px] mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#142B45] font-sans tracking-tight">
            Safety Alerts Management
          </h1>
          <p className="text-sm text-[#64748B] mt-0.5">
            Broadcast emergency alerts, dispatch live citizen warnings, or
            retract hazards.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <AppButton
            variant="secondary"
            size="sm"
            leftIcon={<Download className="w-4 h-4" />}
            onClick={() => showComingSoon("Alert log export is coming soon.")}
          >
            Export Log
          </AppButton>
          <Link href="/alerts/create">
            <AppButton
              variant="primary"
              size="sm"
              leftIcon={<Plus className="w-4 h-4" />}
              className="!shadow-none rounded-full"
            >
              Create New Alert
            </AppButton>
          </Link>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <ReportStatusCard
          title="Total Alerts"
          value={counts.all}
          label="Feed"
          icon={<Bell className="w-6 h-6" />}
          color="#51439A"
        />
        <ReportStatusCard
          title="Critical Alerts"
          value={counts.critical}
          label="Tier 1"
          icon={<ShieldAlert className="w-6 h-6" />}
          color="#E83F5D"
        />
        <ReportStatusCard
          title="Urgent Warnings"
          value={counts.warning}
          label="Tier 2"
          icon={<AlertTriangle className="w-6 h-6" />}
          color="#F0783C"
        />
        <ReportStatusCard
          title="Live Broadcasts"
          value={counts.active}
          label="Live"
          icon={<Radio className="w-6 h-6" />}
          color="#16A34A"
        />
      </div>

      {/* Filter and Search Bar */}
      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        filter={severityFilter}
        onFilterChange={setSeverityFilter}
        options={ALERT_FILTER_OPTIONS}
        placeholder="Search alerts by title, hazard, or zone…"
      />

      {/* Alerts Table */}
      <div className="w-full">
        <AlertsTable
          alerts={filteredAlerts}
          selectedId={selectedAlert?.id}
          onSelect={(item) => setSelectedAlert(item)}
        />
      </div>

      {/* Slide-over Inspection & Workflow Overlay */}
      <AlertDetails
        alert={selectedAlert}
        isOpen={Boolean(selectedAlert)}
        onClose={() => setSelectedAlert(null)}
        onStatusChange={handleStatusChange}
        onAddResponseUpdate={handleAddResponseUpdate}
      />
    </div>
  );
}
