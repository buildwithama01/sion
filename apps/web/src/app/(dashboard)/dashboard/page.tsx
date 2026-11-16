import { AppButton } from "@/components/common/AppButton";
import { OverviewStats } from "@/components/dashboard/OverviewStats";
import { RecentAlerts } from "@/components/dashboard/RecentAlerts";
import { RecentReports } from "@/components/dashboard/RecentReports";
import { RecentSOS } from "@/components/dashboard/RecentSOS";
import { ReportActivityChart } from "@/components/dashboard/ReportActivityChart";
import { Plus } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      {/* Page Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#142B45] font-sans tracking-tight">
            Dashboard
          </h1>
          <p className="text-sm text-[#64748B] mt-0.5">
            Monitor incidents, emergencies, users and alerts across SION.
          </p>
        </div>

        {/* Action Buttons — mirrors the reference layout */}
        <div className="flex items-center gap-3 shrink-0">
          <Link href="/alerts/create">
            <AppButton
              variant="primary"
              size="sm"
              leftIcon={<Plus className="w-3.5 h-3.5" />}
              className="!shadow-none rounded-full"
            >
              Dispatch Alert
            </AppButton>
          </Link>
          <Link href="/reports">
            <AppButton variant="secondary" size="sm" className="rounded-full">
              View Reports
            </AppButton>
          </Link>
        </div>
      </div>

      {/* ── Row 1: 4 Stat Cards ── */}
      <OverviewStats />

      {/* ── Row 2: Activity Chart (wider) + Recent SOS (narrower) ── */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
        {/* Bar chart spans 3 cols */}
        <div className="xl:col-span-3">
          <ReportActivityChart />
        </div>
        {/* SOS events spans 2 cols */}
        <div className="xl:col-span-2">
          <RecentSOS />
        </div>
      </div>

      {/* ── Row 3: Recent Reports (wider) + Recent Alerts (narrower) ── */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
        {/* Reports spans 3 cols */}
        <div className="xl:col-span-3">
          <RecentReports />
        </div>
        {/* Alerts spans 2 cols */}
        <div className="xl:col-span-2">
          <RecentAlerts />
        </div>
      </div>
    </div>
  );
}
