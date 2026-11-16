"use client";

import { AppButton } from "@/components/common/AppButton";
import { useComingSoon } from "@/components/common/Modal";
import {
  SearchFilterBar,
  type SearchFilterOption,
} from "@/components/common/SearchFilterBar";
import { ReportStatusCard } from "@/components/reports/ReportStatusCard";
import { SafeBandDetails } from "@/components/safebands/SafeBandDetails";
import { SafeBandsTable } from "@/components/safebands/SafeBandsTable";
import {
  MOCK_SAFEBANDS,
  SafeBandDevice,
  SafeBandStatus,
} from "@/types/safeband";
import {
  Battery,
  CheckCircle2,
  Download,
  Plus,
  Radio,
  Watch,
} from "lucide-react";
import { useMemo, useState } from "react";

type SafeBandFilterOption = "all" | SafeBandStatus;

const SAFEBAND_FILTER_OPTIONS: readonly SearchFilterOption<SafeBandFilterOption>[] =
  [
    { label: "All SafeBands", value: "all" },
    {
      label: "Online & Synced",
      value: "connected",
      activeClassName: "bg-emerald-600 text-white",
    },
    {
      label: "Active Distress",
      value: "sos_triggered",
      activeClassName: "bg-[#E83F5D] text-white",
    },
    {
      label: "Low Battery",
      value: "low_battery",
      activeClassName: "bg-amber-600 text-white",
    },
    {
      label: "Unassigned Stock",
      value: "unpaired",
      activeClassName: "bg-slate-600 text-white",
    },
  ];

export default function SafeBandsPage() {
  const showComingSoon = useComingSoon();
  const [devices, setDevices] = useState<SafeBandDevice[]>(MOCK_SAFEBANDS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<SafeBandFilterOption>("all");
  const [selectedDevice, setSelectedDevice] = useState<SafeBandDevice | null>(
    null,
  );

  // Quick Metrics
  const stats = useMemo(() => {
    return {
      total: devices.length,
      connected: devices.filter((d) => d.status === "connected").length,
      sosDistress: devices.filter((d) => d.status === "sos_triggered").length,
      lowBattery: devices.filter((d) => d.status === "low_battery").length,
      unpaired: devices.filter((d) => d.status === "unpaired").length,
    };
  }, [devices]);

  // Filtering
  const filteredDevices = useMemo(() => {
    return devices.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) {
        return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase().trim();
        return (
          item.id.toLowerCase().includes(q) ||
          item.serialNumber.toLowerCase().includes(q) ||
          (item.assignedUserName &&
            item.assignedUserName.toLowerCase().includes(q)) ||
          item.lastKnownLocation.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [devices, statusFilter, search]);

  const handleUnpair = (id: string) => {
    setDevices((prev) =>
      prev.map((d) =>
        d.id === id
          ? {
              ...d,
              status: "unpaired",
              assignedUserId: undefined,
              assignedUserName: undefined,
              assignedUserPhone: undefined,
            }
          : d,
      ),
    );
    setSelectedDevice(null);
  };

  return (
    <div className="max-w-[1500px] mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#142B45] font-sans tracking-tight">
            SafeBand IoT Fleet Management
          </h1>
          <p className="text-sm text-[#64748B] mt-0.5">
            Monitor registered SafeBand wearable beacons, citizen pairings,
            telemetry signals, and battery health.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <AppButton
            variant="secondary"
            size="sm"
            leftIcon={<Download className="w-4 h-4" />}
            onClick={() =>
              showComingSoon("SafeBand fleet export is coming soon.")
            }
          >
            Export Fleet Log
          </AppButton>
          <AppButton
            variant="primary"
            size="sm"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() =>
              showComingSoon("SafeBand registration is coming soon.")
            }
            className="!shadow-none rounded-full"
          >
            Register Device
          </AppButton>
        </div>
      </div>

      {/* KPI Performance Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <ReportStatusCard
          title="Total Bands"
          value={stats.total}
          label="IoT"
          icon={<Watch className="w-6 h-6" />}
          color="#51439A"
        />
        <ReportStatusCard
          title="Connected & Synced"
          value={stats.connected}
          label="Live"
          icon={<CheckCircle2 className="w-6 h-6" />}
          color="#16A34A"
        />
        <ReportStatusCard
          title="Distress Active"
          value={stats.sosDistress}
          label="SOS"
          icon={<Radio className="w-6 h-6" />}
          color="#E83F5D"
        />
        <ReportStatusCard
          title="Low Battery / Stock"
          value={stats.lowBattery + stats.unpaired}
          label="Alert"
          icon={<Battery className="w-6 h-6" />}
          color="#F0783C"
        />
      </div>

      {/* Filter and Search Bar */}
      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        filter={statusFilter}
        onFilterChange={setStatusFilter}
        options={SAFEBAND_FILTER_OPTIONS}
        placeholder="Search by device ID, serial, citizen name…"
      />

      {/* SafeBands Table */}
      <div className="w-full">
        <SafeBandsTable
          devices={filteredDevices}
          selectedId={selectedDevice?.id}
          onSelect={(d) => setSelectedDevice(d)}
        />
      </div>

      {/* Slide-over Device Details Inspector */}
      <SafeBandDetails
        device={selectedDevice}
        isOpen={Boolean(selectedDevice)}
        onClose={() => setSelectedDevice(null)}
        onUnpair={handleUnpair}
      />
    </div>
  );
}
