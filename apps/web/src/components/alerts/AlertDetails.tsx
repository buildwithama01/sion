"use client";

import { AlertStatusBadge } from "@/components/alerts/AlertStatusBadge";
import { AppButton } from "@/components/common/AppButton";
import { SlideOver } from "@/components/common/SlideOver";
import type { AlertData, AlertStatus, AlertTimelineItem } from "@/types/alert";
import { MapPin, Radio, Smartphone, Users } from "lucide-react";
import { type FormEvent, useState } from "react";

export interface AlertDetailsProps {
  alert: AlertData | null;
  isOpen?: boolean;
  onClose: () => void;
  onStatusChange: (id: string, newStatus: AlertStatus) => void;
  onAddResponseUpdate: (
    id: string,
    update: Omit<AlertTimelineItem, "id">,
  ) => void;
}

export function AlertDetails({
  alert,
  isOpen = true,
  onClose,
  onStatusChange,
  onAddResponseUpdate,
}: AlertDetailsProps) {
  const [updating, setUpdating] = useState(false);
  const [responseHeadline, setResponseHeadline] = useState("");
  const [responseDetails, setResponseDetails] = useState("");
  const [savingResponse, setSavingResponse] = useState(false);

  if (!alert) return null;

  const handleUpdate = (status: AlertStatus) => {
    setUpdating(true);
    setTimeout(() => {
      onStatusChange(alert.id, status);
      setUpdating(false);
    }, 400);
  };

  const handleAddResponseUpdate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const headline = responseHeadline.trim();
    const details = responseDetails.trim();
    if (!headline || !details) return;

    setSavingResponse(true);
    onAddResponseUpdate(alert.id, {
      time: new Intl.DateTimeFormat("en", {
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date()),
      headline,
      details,
    });
    setResponseHeadline("");
    setResponseDetails("");
    setSavingResponse(false);
  };

  const canUpdateResponse =
    alert.status === "active" ||
    alert.status === "contained" ||
    alert.status === "resolved";

  return (
    <SlideOver
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-[#142B45]">
            Alert Preview
          </span>
          <span className="text-xs font-urbanist text-[#51439A] bg-[#51439A]/10 px-2 py-0.5 rounded-lg">
            {alert.trackingId || alert.id}
          </span>
        </div>
      }
      width="lg"
      side="right"
      inset
    >
      <div className="flex flex-col h-full">
        <div className="flex-1 p-6 space-y-6">
          {/* Hero Header Section */}
          <div className="flex items-start gap-4">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h1 className="text-xl font-bold text-[#142B45] truncate">
                  {alert.title}
                </h1>
              </div>

              <p className="text-xs text-[#64748B] flex items-center gap-1.5 mt-1 truncate">
                <MapPin className="w-3.5 h-3.5 text-[#E83F5D] shrink-0" />
                <span className="truncate">{alert.location}</span>
                <span className="text-[#CBD5E1]">-</span>
                <span>{alert.date}</span>
              </p>
            </div>
          </div>

          {/* 4-Column KPI Stats Strip */}
          <div className="rounded-2xl bg-white p-4 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
            <div className="pb-3 sm:pb-0 sm:px-3 first:pl-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                ESTIMATED REACH
              </p>
              <p className="text-base sm:text-lg font-bold text-[#51439A] mt-0.5 flex items-center gap-1">
                <Users className="w-4 h-4 text-[#51439A]" />
                {alert.reachCount
                  ? `${alert.reachCount.toLocaleString()} Citizens`
                  : "0"}
              </p>
            </div>

            <div className="py-3 sm:py-0 sm:px-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                SEVERITY LEVEL
              </p>
              <p className="text-base sm:text-lg font-bold text-[#E83F5D] mt-0.5 capitalize">
                {alert.severity}
              </p>
            </div>

            <div className="py-3 sm:py-0 sm:px-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                CHANNELS
              </p>
              <p className="text-base sm:text-lg font-bold text-[#142B45] mt-0.5 flex items-center gap-1">
                <Smartphone className="w-4 h-4 text-[#51439A]" />
                {alert.broadcastChannels?.length
                  ? `${alert.broadcastChannels.length} Gateways`
                  : "Push + SMS"}
              </p>
            </div>

            <div className="pt-3 sm:pt-0 sm:px-3 last:pr-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                STATUS
              </p>
              <div className="mt-0.5">
                <AlertStatusBadge status={alert.status} />
              </div>
            </div>
          </div>

          {/* Alert Details (2-Column Key-Value Grid) */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#142B45]">Alert Details</h3>
            <div className="rounded-2xl bg-[#F7F9FC]/60 p-4 grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6 text-xs sm:text-sm">
              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Alert Hazard Category
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  {alert.category}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Target Broadcast Sector
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  {alert.location}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Authorizing Command
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  {alert.sourceAgency || "SION Central Emergency Command"}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Delivery Gateways
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  Mobile Push (FCM), Telco SMS, Siren Audio
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Dispatched Timestamp
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  {alert.date} • {alert.timeAgo}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Compliance Reference
                </span>
                <span className="font-urbanist text-xs text-[#51439A] font-semibold mt-0.5 block">
                  SION-BROADCAST-LAW-SEC12
                </span>
              </div>
            </div>
          </div>

          {/* Active Broadcast Highlight Card */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#142B45]">
                Active Broadcast Pipeline
              </h3>
            </div>

            <div className="rounded-2xl bg-white p-4 space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="font-urbanist text-xs font-bold text-[#51439A] flex items-center gap-1.5">
                  <Radio className="w-4 h-4 text-[#51439A]" />
                  BROADCAST BEACON #{alert.trackingId || alert.id}
                </span>
                <AlertStatusBadge status={alert.status} />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-[#E2E8F0] text-xs">
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    Target Geo-Fence
                  </span>
                  <span className="font-semibold text-[#142B45]">
                    5.0 km radius
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    Ack Rate
                  </span>
                  <span className="font-semibold text-emerald-600">96.4%</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    Expiry Policy
                  </span>
                  <span className="font-semibold text-[#142B45]">
                    24 hrs active
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    Carrier Retries
                  </span>
                  <span className="font-semibold text-[#142B45]">
                    Auto-resend
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Hazard Advisory Narrative */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-[#142B45]">
              Public Safety Instructions
            </h3>
            <div className="p-4 rounded-2xl bg-[#F8FAFC]">
              <p className="text-xs sm:text-sm text-[#142B45] leading-relaxed">
                {alert.description ||
                  "All citizens residing or commuting within this perimeter are advised to maintain situational awareness, avoid low-lying drainage passages, and monitor emergency radios."}
              </p>
            </div>
          </div>

          {canUpdateResponse && (
            <section className="space-y-3" aria-label="Live response updates">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-bold text-[#142B45]">
                  Live Response Updates
                </h3>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#16A34A]">
                  Published alert
                </span>
              </div>

              <form
                onSubmit={handleAddResponseUpdate}
                className="rounded-2xl bg-white p-4 space-y-3"
              >
                <input
                  value={responseHeadline}
                  onChange={(event) => setResponseHeadline(event.target.value)}
                  maxLength={120}
                  required
                  placeholder="Update headline"
                  aria-label="Update headline"
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] px-3 py-2.5 text-sm text-[#142B45] placeholder:text-[#94A3B8] focus:border-[#51439A] focus:outline-none"
                />
                <textarea
                  value={responseDetails}
                  onChange={(event) => setResponseDetails(event.target.value)}
                  maxLength={1000}
                  required
                  rows={3}
                  placeholder="Share the latest response information for citizens"
                  aria-label="Update details"
                  className="w-full resize-y rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] px-3 py-2.5 text-sm leading-5 text-[#142B45] placeholder:text-[#94A3B8] focus:border-[#51439A] focus:outline-none"
                />
                <div className="flex justify-end">
                  <AppButton
                    type="submit"
                    variant="primary"
                    size="sm"
                    isLoading={savingResponse}
                    disabled={
                      !responseHeadline.trim() || !responseDetails.trim()
                    }
                  >
                    Post Response Update
                  </AppButton>
                </div>
              </form>

              <ol className="space-y-3">
                {alert.updates.map((update) => (
                  <li key={update.id} className="rounded-xl bg-white px-4 py-3">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-semibold text-[#142B45]">
                        {update.headline}
                      </p>
                      <time className="shrink-0 font-urbanist text-xs text-[#64748B]">
                        {update.time}
                      </time>
                    </div>
                    <p className="mt-1 text-sm leading-5 text-[#64748B]">
                      {update.details}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>

        {/* Action Controls */}
        <div className="shrink-0 border-t border-[#E2E8F0] bg-[#F7F9FC] p-4 flex flex-col gap-2">
          {alert.status === "active" && (
            <div className="flex gap-2">
              <AppButton
                variant="danger"
                size="md"
                className="flex-1"
                isLoading={updating}
                onClick={() => handleUpdate("retracted")}
              >
                Retract Hazard Alert
              </AppButton>
              <AppButton
                variant="outline"
                size="md"
                onClick={() => handleUpdate("draft")}
              >
                Convert to Draft
              </AppButton>
            </div>
          )}
          {alert.status === "draft" && (
            <AppButton
              variant="primary"
              size="md"
              className="w-full"
              isLoading={updating}
              onClick={() => handleUpdate("active")}
            >
              Publish &amp; Broadcast Now
            </AppButton>
          )}
          {alert.status === "retracted" && (
            <AppButton
              variant="secondary"
              size="md"
              className="w-full"
              onClick={() => handleUpdate("active")}
            >
              Re-activate Alert Broadcast
            </AppButton>
          )}
        </div>
      </div>
    </SlideOver>
  );
}

export default AlertDetails;
