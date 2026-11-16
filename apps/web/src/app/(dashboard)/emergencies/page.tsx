"use client";

import { AppButton } from "@/components/common/AppButton";
import { useComingSoon } from "@/components/common/Modal";
import {
  SearchFilterBar,
  type SearchFilterOption,
} from "@/components/common/SearchFilterBar";
import { SOSDetails } from "@/components/emergencies/SOSDetails";
import { SOSEventsTable } from "@/components/emergencies/SOSEventsTable";
import { ReportStatusCard } from "@/components/reports/ReportStatusCard";
import { MOCK_SOS_EVENTS, SOSEvent, SOSEventStatus } from "@/types/sos";
import { Download, Radio } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";

type EmergencyFilterOption = "all" | SOSEventStatus;

const EMERGENCY_FILTER_OPTIONS: readonly SearchFilterOption<EmergencyFilterOption>[] =
  [
    { label: "All Activations", value: "all" },
    {
      label: "Active Distress",
      value: "active",
      activeClassName: "bg-[#E83F5D] text-white",
    },
    {
      label: "Contained",
      value: "contained",
      activeClassName: "bg-amber-600 text-white",
    },
    {
      label: "Resolved",
      value: "resolved",
      activeClassName: "bg-green-600 text-white",
    },
  ];

function EmergenciesPageContent() {
  const showComingSoon = useComingSoon();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [events, setEvents] = useState<SOSEvent[]>(MOCK_SOS_EVENTS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | SOSEventStatus>(
    "all",
  );
  const [selectedEvent, setSelectedEvent] = useState<SOSEvent | null>(
    () =>
      events.find((event) => event.id === searchParams.get("selected")) ?? null,
  );

  // Stats calculation
  const stats = useMemo(() => {
    return {
      all: events.length,
      active: events.filter((e) => e.status === "active").length,
      contained: events.filter((e) => e.status === "contained").length,
      resolved: events.filter((e) => e.status === "resolved").length,
    };
  }, [events]);

  // Filtering
  const filteredEvents = useMemo(() => {
    return events.filter((e) => {
      if (statusFilter !== "all" && e.status !== statusFilter) {
        return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase().trim();
        return (
          e.userName.toLowerCase().includes(q) ||
          e.deviceId.toLowerCase().includes(q) ||
          e.location.toLowerCase().includes(q) ||
          e.trackingId.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [events, statusFilter, search]);

  const handleStatusUpdate = (id: string, newStatus: SOSEventStatus) => {
    setEvents((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status: newStatus } : e)),
    );
    if (selectedEvent && selectedEvent.id === id) {
      setSelectedEvent((prev) =>
        prev ? { ...prev, status: newStatus } : null,
      );
    }
  };

  return (
    <div className="max-w-[1500px] mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#142B45] font-sans tracking-tight">
            Emergency & SOS Management
          </h1>
          <p className="text-sm text-[#64748B] mt-0.5">
            Monitor real-time SafeBand SOS distress triggers and first responder
            dispatches.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <AppButton
            variant="secondary"
            size="sm"
            leftIcon={<Download className="w-4 h-4" />}
            onClick={() =>
              showComingSoon("Emergency response log export is coming soon.")
            }
          >
            Export Log
          </AppButton>
          <AppButton
            variant="danger"
            size="sm"
            leftIcon={<Radio className="w-4 h-4" />}
            onClick={() =>
              showComingSoon("Priority emergency broadcasts are coming soon.")
            }
            className="!shadow-none rounded-full"
          >
            Emergency Broadcast
          </AppButton>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <ReportStatusCard
          title="Distress Events"
          value={stats.all}
          label="Total"
          color="#51439A"
        />
        <ReportStatusCard
          title="Active Emergencies"
          value={stats.active}
          label="SOS"
          color="#E83F5D"
        />
        <ReportStatusCard
          title="Contained / Dispatched"
          value={stats.contained}
          label="Unit"
          color="#B45309"
        />
        <ReportStatusCard
          title="Resolved Today"
          value={stats.resolved}
          label="Safe"
          color="#15803D"
        />
      </div>

      {/* Filter / Search Header */}
      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        filter={statusFilter}
        onFilterChange={setStatusFilter}
        options={EMERGENCY_FILTER_OPTIONS}
        placeholder="Search by citizen, location, or tracking ID..."
      />

      {/* Full-width Events Table */}
      <div className="w-full">
        <SOSEventsTable
          events={filteredEvents}
          selectedId={selectedEvent?.id}
          onSelect={(e) => setSelectedEvent(e)}
        />
      </div>

      {/* Slide-over Overlay from the Right */}
      <SOSDetails
        event={selectedEvent}
        isOpen={Boolean(selectedEvent)}
        onClose={() => {
          setSelectedEvent(null);
          router.replace("/emergencies", { scroll: false });
        }}
        onStatusUpdate={handleStatusUpdate}
      />
    </div>
  );
}

export default function EmergenciesPage() {
  return (
    <Suspense fallback={null}>
      <EmergenciesPageContent />
    </Suspense>
  );
}
