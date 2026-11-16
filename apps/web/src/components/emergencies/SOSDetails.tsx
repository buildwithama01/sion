"use client";

import { AppButton } from "@/components/common/AppButton";
import { useComingSoon } from "@/components/common/Modal";
import { SlideOver } from "@/components/common/SlideOver";
import { SOSStatusBadge } from "@/components/emergencies/SOSStatusBadge";
import type { SOSEvent, SOSEventStatus } from "@/types/sos";
import { Battery, Heart, MapPin, Mic, Radio } from "lucide-react";
import { useState } from "react";

export interface SOSDetailsProps {
  event: SOSEvent | null;
  isOpen?: boolean;
  onClose: () => void;
  onStatusUpdate: (id: string, newStatus: SOSEventStatus) => void;
}

export function SOSDetails({
  event,
  isOpen = true,
  onClose,
  onStatusUpdate,
}: SOSDetailsProps) {
  const showComingSoon = useComingSoon();
  const [isUpdating, setIsUpdating] = useState(false);
  const [dispatchUnit, setDispatchUnit] = useState(
    event?.dispatchedUnit || "Lekki Quick Response Unit 1",
  );

  if (!event) return null;

  const handleUpdate = (status: SOSEventStatus) => {
    setIsUpdating(true);
    setTimeout(() => {
      onStatusUpdate(event.id, status);
      setIsUpdating(false);
    }, 400);
  };

  return (
    <SlideOver
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2">
          <span className="font-bold text-[#142B45]">Emergency Preview</span>
          <span className="text-xs font-urbanist text-[#E83F5D] bg-rose-50 px-2 py-0.5 rounded-lg ">
            {event.trackingId}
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
                  {event.userName}
                </h1>
                <SOSStatusBadge status={event.status} />
              </div>

              <p className="text-xs text-[#64748B] flex items-center gap-1.5 mt-1 truncate">
                <MapPin className="w-3.5 h-3.5 text-[#E83F5D] shrink-0" />
                <span className="truncate">{event.location}</span>
              </p>
            </div>
          </div>

          {/* 4-Column KPI Stats Strip */}
          <div className="rounded-2xl bg-white p-4 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
            <div className="pb-3 sm:pb-0 sm:px-3 first:pl-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                HEART RATE
              </p>
              <p className="text-base sm:text-lg font-bold text-[#E83F5D] mt-0.5 flex items-center gap-1">
                <Heart className="w-4 h-4 text-[#E83F5D] animate-pulse" />
                {event.heartRate ? `${event.heartRate} bpm` : "-- bpm"}
              </p>
            </div>

            <div className="py-3 sm:py-0 sm:px-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                SKIN TEMP
              </p>
              <p className="text-base sm:text-lg font-bold text-[#142B45] mt-0.5">
                {event.temperature ? `${event.temperature}°C` : "--°C"}
              </p>
            </div>

            <div className="py-3 sm:py-0 sm:px-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                BAND BATTERY
              </p>
              <p className="text-base sm:text-lg font-bold text-[#142B45] mt-0.5 flex items-center gap-1">
                <Battery className="w-4 h-4 text-green-600" />
                {event.deviceBattery}%
              </p>
            </div>

            <div className="pt-3 sm:pt-0 sm:px-3 last:pr-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                SIGNAL STATUS
              </p>
              <p className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-200 mt-1 inline-block">
                GPS LOCKED
              </p>
            </div>
          </div>

          {/* Emergency Details (2-Column Key-Value Grid) */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#142B45]">
              Emergency Details
            </h3>
            <div className="rounded-2xl bg-[#F7F9FC]/60 p-4 grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6 text-xs sm:text-sm">
              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Distress Trigger Type
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block capitalize">
                  {event.triggerType} Trigger
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Citizen Contact
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  {event.userPhone}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  SafeBand Device ID
                </span>
                <span className="font-urbanist text-[#51439A] font-semibold mt-0.5 block">
                  {event.deviceId}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Dispatched Field Unit
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  {event.dispatchedUnit || "Pending Dispatch Claim"}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Trigger Timestamp
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  {event.timestamp} ({event.timeAgo})
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  GPS Coordinates
                </span>
                <span className="font-urbanist text-xs text-[#142B45] font-semibold mt-0.5 block">
                  {event.coordinates
                    ? `${event.coordinates.lat}, ${event.coordinates.lng}`
                    : "Coordinates unavailable"}
                </span>
              </div>
            </div>
          </div>

          {/* Active Highlight Card */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#142B45]">
                Active SOS Beacon
              </h3>
            </div>

            <div className="rounded-2xl  bg-rose-50/40 p-4 space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="font-urbanist text-xs font-bold text-[#E83F5D] flex items-center gap-1.5">
                  <Radio className="w-4 h-4 animate-pulse text-[#E83F5D]" />
                  LIVE DISTRESS FEED #{event.trackingId}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-rose-200/60 text-xs">
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    Telemetry
                  </span>
                  <span className="font-semibold text-[#142B45]">
                    Active BLE Hub
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    Response ETA
                  </span>
                  <span className="font-semibold text-[#E83F5D]">4 mins</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    Field Team
                  </span>
                  <span className="font-semibold text-[#142B45]">
                    {dispatchUnit}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    Alert Level
                  </span>
                  <span className="font-semibold text-[#E83F5D]">
                    Tier 1 Critical
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Audio Memo */}
          {event.audioRecordingAvailable && (
            <div className="p-4 rounded-2xl bg-white space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#142B45] flex items-center gap-1.5">
                  <Mic className="w-4 h-4 text-[#51439A]" />
                  Citizen Audio Ambience Recording
                </span>
                <span className="text-[11px] text-[#64748B] font-urbanist">
                  0:14 SEC
                </span>
              </div>
              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    showComingSoon("SafeBand audio playback is coming soon.")
                  }
                  className="px-3 py-1.5 rounded-xl bg-[#51439A] text-white text-xs font-semibold hover:bg-[#3d327a] transition-colors"
                >
                  Play Recording
                </button>
                <span className="text-xs text-[#64748B]">
                  Captured on trigger
                </span>
              </div>
            </div>
          )}

          {/* Notes */}
          {event.notes && (
            <div className="p-4 rounded-2xl bg-[#F8FAFC]">
              <p className="text-xs font-bold text-[#64748B] uppercase tracking-wider mb-1">
                Dispatcher Notes &amp; Observations
              </p>
              <p className="text-xs sm:text-sm text-[#142B45] leading-relaxed">
                {event.notes}
              </p>
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="shrink-0 border-t border-[#E2E8F0] bg-[#F7F9FC] p-4 flex flex-col gap-2">
          {event.status === "active" && (
            <div className="flex gap-2">
              <AppButton
                variant="primary"
                size="md"
                className="flex-1"
                isLoading={isUpdating}
                onClick={() => handleUpdate("contained")}
              >
                Mark as Contained
              </AppButton>
              <AppButton
                variant="outline"
                size="md"
                onClick={() => handleUpdate("resolved")}
              >
                Resolve
              </AppButton>
            </div>
          )}
          {event.status === "contained" && (
            <AppButton
              variant="primary"
              size="md"
              className="w-full"
              isLoading={isUpdating}
              onClick={() => handleUpdate("resolved")}
            >
              Resolve Emergency
            </AppButton>
          )}
          {event.status === "resolved" && (
            <AppButton
              variant="secondary"
              size="md"
              className="w-full"
              onClick={() => handleUpdate("active")}
            >
              Reopen SOS Alert
            </AppButton>
          )}
        </div>
      </div>
    </SlideOver>
  );
}

export default SOSDetails;
