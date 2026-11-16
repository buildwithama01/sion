"use client";

import { AppButton } from "@/components/common/AppButton";
import { useComingSoon } from "@/components/common/Modal";
import { SlideOver } from "@/components/common/SlideOver";
import { DeviceStatusBadge } from "@/components/safebands/DeviceStatusBadge";
import type { SafeBandDevice } from "@/types/safeband";
import { Battery, Heart, Radio, RotateCw } from "lucide-react";
import { useState } from "react";

export interface SafeBandDetailsProps {
  device: SafeBandDevice | null;
  isOpen?: boolean;
  onClose: () => void;
  onReboot?: (id: string) => void;
  onUnpair?: (id: string) => void;
}

export function SafeBandDetails({
  device,
  isOpen = true,
  onClose,
  onReboot,
  onUnpair,
}: SafeBandDetailsProps) {
  const showComingSoon = useComingSoon();
  const [rebooting, setRebooting] = useState(false);

  if (!device) return null;

  const handleReboot = () => {
    setRebooting(true);
    setTimeout(() => {
      setRebooting(false);
      if (onReboot) onReboot(device.id);
      showComingSoon("Remote SafeBand restart is coming soon.");
    }, 600);
  };

  const handleUnpair = () => {
    if (
      confirm(
        "Are you sure you want to unpair this SafeBand from the citizen? Emergency SOS alerts from this hardware unit will no longer tie to this user.",
      )
    ) {
      if (onUnpair) onUnpair(device.id);
    }
  };

  return (
    <SlideOver
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-[#142B45]">
            SafeBand Preview
          </span>
          <span className="text-xs font-urbanist text-[#51439A] bg-[#51439A]/10 px-2 py-0.5 rounded-lg">
            {device.id}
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
                <h1 className="text-xl font-bold text-[#142B45] font-urbanist truncate">
                  {device.id}
                </h1>
                <DeviceStatusBadge status={device.status} />
              </div>
            </div>
          </div>

          {/* 4-Column KPI Stats Strip */}
          <div className="rounded-2xl bg-white p-4 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
            <div className="pb-3 sm:pb-0 sm:px-3 first:pl-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                BATTERY LEVEL
              </p>
              <p className="text-base sm:text-lg font-bold text-[#142B45] mt-0.5 flex items-center gap-1 font-urbanist">
                <Battery className="w-4 h-4 text-emerald-600" />
                {device.batteryLevel}%
              </p>
            </div>

            <div className="py-3 sm:py-0 sm:px-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                PULSE / VITALS
              </p>
              <p className="text-base sm:text-lg font-bold text-[#E83F5D] mt-0.5 flex items-center gap-1">
                <Heart className="w-4 h-4 text-[#E83F5D]" />
                {device.vitals?.heartRate
                  ? `${device.vitals.heartRate} bpm`
                  : "No reading"}
              </p>
            </div>

            <div className="py-3 sm:py-0 sm:px-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                FIRMWARE
              </p>
              <p className="text-base sm:text-lg font-bold text-[#51439A] font-urbanist mt-0.5">
                v2.4.1 IoT
              </p>
            </div>

            <div className="pt-3 sm:pt-0 sm:px-3 last:pr-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                BLE SIGNAL
              </p>
              <p className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-200 mt-1 inline-block">
                -62 dBm Strong
              </p>
            </div>
          </div>

          {/* Device Details (2-Column Key-Value Grid) */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#142B45]">
              Device Telemetry &amp; Specs
            </h3>
            <div className="rounded-2xl bg-[#F7F9FC]/60 p-4 grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6 text-xs sm:text-sm">
              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Serial Number
                </span>
                <span className="font-urbanist text-[#142B45] font-semibold mt-0.5 block">
                  {device.serialNumber}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Assigned Citizen
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  {device.assignedUserName || "None (Hardware Stock)"}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Emergency Phone Contact
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  {device.assignedUserPhone || "Unconfigured"}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Last Known Location
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  {device.lastKnownLocation}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Hardware Model
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  SafeBand Pro Gen-3 Waterproof
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Last Heartbeat Sync
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  {device.lastHeartbeat}
                </span>
              </div>
            </div>
          </div>

          {/* Active Highlight Card */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#142B45]">
                Active Telemetry Heartbeat
              </h3>
            </div>

            <div className="rounded-2xl bg-white p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-urbanist text-xs font-bold text-[#51439A] flex items-center gap-1.5">
                  <Radio className="w-4 h-4 text-[#51439A]" />
                  BEACON SYNC #{device.id}
                </span>
                <DeviceStatusBadge status={device.status} />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-[#E2E8F0] text-xs">
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    Fall Sensor
                  </span>
                  <span className="font-semibold text-emerald-600">
                    Active (Calibrated)
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    GPS Fix
                  </span>
                  <span className="font-semibold text-emerald-600">
                    High Precision
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    Cellular Uplink
                  </span>
                  <span className="font-semibold text-[#142B45]">
                    4G LTE-M / NB-IoT
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    Distress Button
                  </span>
                  <span className="font-semibold text-emerald-600">
                    Arm Ready
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="shrink-0 border-t border-[#E2E8F0] bg-[#F7F9FC] p-4 flex gap-2">
          <AppButton
            variant="outline"
            size="md"
            leftIcon={
              <RotateCw
                className={`w-4 h-4 ${rebooting ? "animate-spin" : ""}`}
              />
            }
            isLoading={rebooting}
            onClick={handleReboot}
            className="flex-1"
          >
            Remote Soft Reboot
          </AppButton>
          {device.assignedUserId && (
            <AppButton
              variant="danger"
              size="md"
              onClick={handleUnpair}
              className="!shadow-none rounded-full"
            >
              Unpair Wearer
            </AppButton>
          )}
        </div>
      </div>
    </SlideOver>
  );
}

export default SafeBandDetails;
