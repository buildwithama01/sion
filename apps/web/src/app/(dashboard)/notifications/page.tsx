"use client";

import { AppButton } from "@/components/common/AppButton";
import { useComingSoon } from "@/components/common/Modal";
import {
  SearchFilterBar,
  type SearchFilterOption,
} from "@/components/common/SearchFilterBar";
import { NotificationDetails } from "@/components/notifications/NotificationDetails";
import { NotificationsTable } from "@/components/notifications/NotificationsTable";
import { ReportStatusCard } from "@/components/reports/ReportStatusCard";
import {
  MOCK_NOTIFICATIONS,
  NotificationLog,
  NotificationType,
} from "@/types/notification";
import {
  AlertTriangle,
  Bell,
  CheckCircle2,
  Download,
  Send,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

type NotifFilterOption = "all" | NotificationType;

const NOTIFICATION_FILTER_OPTIONS: readonly SearchFilterOption<NotifFilterOption>[] =
  [
    { label: "All Notifications", value: "all" },
    {
      label: "Emergency Alerts",
      value: "alert",
      activeClassName: "bg-[#E83F5D] text-white",
    },
    {
      label: "Report Updates",
      value: "report",
      activeClassName: "bg-[#51439A] text-white",
    },
    {
      label: "SafeBand SOS Beacons",
      value: "sos",
      activeClassName: "bg-rose-700 text-white",
    },
    {
      label: "System",
      value: "system",
      activeClassName: "bg-slate-800 text-white",
    },
  ];

export default function NotificationsPage() {
  const showComingSoon = useComingSoon();
  const [notifications, setNotifications] =
    useState<NotificationLog[]>(MOCK_NOTIFICATIONS);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<NotifFilterOption>("all");
  const [selectedNotif, setSelectedNotif] = useState<NotificationLog | null>(
    null,
  );

  // Quick Metrics
  const stats = useMemo(() => {
    const total = notifications.length;
    const totalDispatched = notifications.reduce(
      (acc, n) => acc + n.recipientCount,
      0,
    );
    const totalDelivered = notifications.reduce(
      (acc, n) => acc + n.deliveredCount,
      0,
    );
    const totalFailed = notifications.reduce(
      (acc, n) => acc + n.failedCount,
      0,
    );
    const avgDeliveryRate =
      totalDispatched > 0
        ? Math.round((totalDelivered / totalDispatched) * 100)
        : 100;

    return {
      total,
      totalDispatched,
      totalDelivered,
      totalFailed,
      avgDeliveryRate,
    };
  }, [notifications]);

  // Filtering
  const filteredNotifications = useMemo(() => {
    return notifications.filter((item) => {
      if (typeFilter !== "all" && item.type !== typeFilter) {
        return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase().trim();
        return (
          item.title.toLowerCase().includes(q) ||
          item.message.toLowerCase().includes(q) ||
          item.trackingId.toLowerCase().includes(q) ||
          item.recipientGroup.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [notifications, typeFilter, search]);

  const handleRetry = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === id
          ? {
              ...n,
              status: "delivered",
              deliveredCount: n.recipientCount,
              failedCount: 0,
            }
          : n,
      ),
    );
  };

  return (
    <div className="max-w-[1500px] mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#142B45] font-sans tracking-tight">
            Notifications &amp; Dispatch History
          </h1>
          <p className="text-sm text-[#64748B] mt-0.5">
            Monitor push notifications, SafeBand haptics, and SMS broadcast
            delivery rates across SION.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <AppButton
            variant="secondary"
            size="sm"
            leftIcon={<Download className="w-4 h-4" />}
            onClick={() =>
              showComingSoon("Notification delivery export is coming soon.")
            }
          >
            Export Telemetry
          </AppButton>
          <Link href="/alerts/create">
            <AppButton
              variant="primary"
              size="sm"
              leftIcon={<Send className="w-4 h-4" />}
              className="!shadow-none rounded-full"
            >
              Compose Broadcast
            </AppButton>
          </Link>
        </div>
      </div>

      {/* KPI Performance Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <ReportStatusCard
          title="Broadcasts Sent"
          value={stats.total}
          label="Log"
          icon={<Bell className="w-6 h-6" />}
          color="#51439A"
        />
        <ReportStatusCard
          title="Average Delivery Rate"
          value={`${stats.avgDeliveryRate}%`}
          label="Pass"
          icon={<CheckCircle2 className="w-6 h-6" />}
          color="#16A34A"
        />
        <ReportStatusCard
          title="Delivered Pushes"
          value={stats.totalDelivered.toLocaleString()}
          label="Reach"
          icon={<Send className="w-6 h-6" />}
          color="#51439A"
        />
        <ReportStatusCard
          title="Carrier Drops / Failed"
          value={stats.totalFailed.toLocaleString()}
          label="Drop"
          icon={<AlertTriangle className="w-6 h-6" />}
          color="#E83F5D"
        />
      </div>

      {/* Filter and Search Bar */}
      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        filter={typeFilter}
        onFilterChange={setTypeFilter}
        options={NOTIFICATION_FILTER_OPTIONS}
        placeholder="Search by subject, target group, tracking ID…"
      />

      {/* Notifications Table */}
      <div className="w-full">
        <NotificationsTable
          notifications={filteredNotifications}
          selectedId={selectedNotif?.id}
          onSelect={(n) => setSelectedNotif(n)}
        />
      </div>

      {/* Slide-over Notification Details */}
      <NotificationDetails
        notification={selectedNotif}
        isOpen={Boolean(selectedNotif)}
        onClose={() => setSelectedNotif(null)}
        onRetry={handleRetry}
      />
    </div>
  );
}
