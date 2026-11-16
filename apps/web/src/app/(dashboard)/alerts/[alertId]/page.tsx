"use client";

import { AlertPreview } from "@/components/alerts/AlertPreview";
import { AlertStatusBadge } from "@/components/alerts/AlertStatusBadge";
import { AppButton } from "@/components/common/AppButton";
import { AlertData, AlertStatus, MOCK_ALERTS } from "@/types/alert";
import {
  ArrowLeft,
  CheckCircle2,
  MapPin,
  Radio,
  RotateCcw,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { use, useState } from "react";

interface PageProps {
  params: Promise<{ alertId: string }>;
}

export default function AlertDetailPage({ params }: PageProps) {
  const router = useRouter();
  const resolvedParams = use(params);
  const alertId = resolvedParams.alertId;

  const found = MOCK_ALERTS.find((a) => a.id === alertId) || MOCK_ALERTS[0];
  const [alertData, setAlertData] = useState<AlertData>(found);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleStatusUpdate = (newStatus: AlertStatus) => {
    setIsUpdating(true);
    setTimeout(() => {
      setAlertData((prev) => ({ ...prev, status: newStatus }));
      setIsUpdating(false);
    }, 400);
  };

  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <Link
          href="/alerts"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#64748B] hover:text-[#51439A] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Alerts Management</span>
        </Link>
        <div className="flex items-center gap-2">
          <span className="text-xs text-[#94A3B8]">Broadcast ID:</span>
          <span className="text-xs font-mono font-bold text-[#142B45] bg-white px-2.5 py-1 rounded-lg border border-[#E2E8F0]">
            {alertData.trackingId || alertData.id}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Left: Main Alert Record Information */}
        <div className="xl:col-span-7 2xl:col-span-8 space-y-6">
          {/* Main Title Card */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <AlertStatusBadge severity={alertData.severity} />
                <AlertStatusBadge status={alertData.status} />
              </div>
              <span className="text-xs text-[#94A3B8]">
                Dispatched {alertData.date}
              </span>
            </div>

            <h1 className="text-2xl font-bold text-[#142B45] font-sans">
              {alertData.title}
            </h1>

            <div className="flex items-center gap-4 text-xs text-[#64748B] flex-wrap pt-3 border-t border-[#F1F5F9]">
              <span className="flex items-center gap-1.5 font-medium text-[#142B45]">
                <MapPin className="w-4 h-4 text-[#E83F5D]" />
                {alertData.location}
              </span>
              <span>•</span>
              <span>Issuing Agency: {alertData.sourceAgency}</span>
              {alertData.reachCount && (
                <>
                  <span>•</span>
                  <span className="text-[#51439A] font-semibold flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    {alertData.reachCount.toLocaleString()} Citizens Reached
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Situation Narrative */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 space-y-2">
            <h3 className="text-xs font-bold text-[#142B45] uppercase tracking-wider">
              Official Situation Narrative
            </h3>
            <p className="text-sm text-[#142B45] leading-relaxed">
              {alertData.description}
            </p>
          </div>

          {/* Public Guidelines */}
          {alertData.safetyInstructions && (
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 space-y-3">
              <h3 className="text-xs font-bold text-[#142B45] uppercase tracking-wider">
                Direct Citizen Safety Instructions
              </h3>
              <div className="space-y-2">
                {alertData.safetyInstructions.map((instruction, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 text-xs text-[#142B45] p-3 rounded-xl bg-[#F7F9FC] border border-[#E2E8F0]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{instruction}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Broadcast Governance Workflow */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 space-y-4">
            <h3 className="text-xs font-bold text-[#142B45] uppercase tracking-wider">
              Broadcast Lifecycle Governance
            </h3>
            <p className="text-xs text-[#64748B]">
              Control whether this advisory is actively displayed on mobile
              citizen screens and devices.
            </p>

            <div className="flex items-center gap-3 pt-2">
              {alertData.status === "active" && (
                <>
                  <AppButton
                    variant="outline"
                    size="md"
                    isLoading={isUpdating}
                    leftIcon={<RotateCcw className="w-4 h-4" />}
                    onClick={() => handleStatusUpdate("retracted")}
                  >
                    Retract Broadcast
                  </AppButton>
                  <AppButton
                    variant="primary"
                    size="md"
                    isLoading={isUpdating}
                    onClick={() => handleStatusUpdate("resolved")}
                  >
                    Mark Hazard Resolved
                  </AppButton>
                </>
              )}

              {alertData.status === "retracted" && (
                <AppButton
                  variant="primary"
                  size="md"
                  isLoading={isUpdating}
                  leftIcon={<Radio className="w-4 h-4" />}
                  onClick={() => handleStatusUpdate("active")}
                >
                  Re-publish Active Alert
                </AppButton>
              )}

              {alertData.status === "resolved" && (
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl">
                  Hazard Resolved & Archived
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right: Live Mobile Preview Simulation */}
        <div className="xl:col-span-5 2xl:col-span-4">
          <div className="sticky top-20 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#64748B] px-1">
              Active Citizen Device Rendering
            </p>
            <AlertPreview alert={alertData} />
          </div>
        </div>
      </div>
    </div>
  );
}
