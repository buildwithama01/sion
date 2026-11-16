"use client";

import { AppButton } from "@/components/common/AppButton";
import { useComingSoon } from "@/components/common/Modal";
import { DeviceStatusBadge } from "@/components/safebands/DeviceStatusBadge";
import { MOCK_SAFEBANDS, SafeBandDevice } from "@/types/safeband";
import { ArrowLeft, Battery, RotateCw, Watch } from "lucide-react";
import Link from "next/link";
import { use, useState } from "react";

interface PageProps {
  params: Promise<{ deviceId: string }>;
}

export default function SafeBandDetailPage({ params }: PageProps) {
  const showComingSoon = useComingSoon();
  const resolvedParams = use(params);
  const deviceId = resolvedParams.deviceId;

  const found =
    MOCK_SAFEBANDS.find((d) => d.id === deviceId) || MOCK_SAFEBANDS[0];
  const [device, setDevice] = useState<SafeBandDevice>(found);
  const [isRebooting, setIsRebooting] = useState(false);

  const handleReboot = () => {
    setIsRebooting(true);
    setTimeout(() => {
      setIsRebooting(false);
      showComingSoon("Remote SafeBand restart is coming soon.");
    }, 600);
  };

  return (
    <div className="max-w-[1200px] mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <Link
          href="/safebands"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#64748B] hover:text-[#51439A] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to SafeBand Fleet</span>
        </Link>
        <span className="text-xs text-[#94A3B8] font-mono">
          Hardware Beacon Record: {device.id}
        </span>
      </div>

      {/* Main Device Identity Card */}
      <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#51439A]/10 text-[#51439A] flex items-center justify-center font-bold text-2xl shrink-0">
              <Watch className="w-8 h-8 text-[#51439A]" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-[#142B45] font-sans">
                  {device.model} ({device.id})
                </h1>
                <DeviceStatusBadge status={device.status} />
              </div>
              <p className="text-xs text-[#64748B] mt-1">
                Serial: {device.serialNumber} • MAC: {device.macAddress}
              </p>
              <p className="text-xs text-[#51439A] font-semibold mt-1">
                Firmware Version: {device.firmwareVersion} (Certified Build)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <AppButton
              variant="outline"
              size="md"
              isLoading={isRebooting}
              leftIcon={<RotateCw className="w-4 h-4" />}
              onClick={handleReboot}
            >
              Remote Restart
            </AppButton>
          </div>
        </div>

        {/* Live Vitals Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-[#F1F5F9]">
          <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E2E8F0]">
            <p className="text-xs text-[#64748B]">Battery Percentage</p>
            <p className="text-xl font-bold text-emerald-600 mt-0.5 flex items-center gap-1">
              <Battery className="w-4 h-4" />
              {device.batteryLevel}%
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E2E8F0]">
            <p className="text-xs text-[#64748B]">Heart Rate Sensor</p>
            <p className="text-xl font-bold text-[#E83F5D] mt-0.5">
              {device.vitals?.heartRate
                ? `${device.vitals.heartRate} bpm`
                : "--"}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E2E8F0]">
            <p className="text-xs text-[#64748B]">Skin Temperature</p>
            <p className="text-xl font-bold text-[#142B45] mt-0.5">
              {device.vitals?.skinTemp ? `${device.vitals.skinTemp}°C` : "--"}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E2E8F0]">
            <p className="text-xs text-[#64748B]">Last Gateway Heartbeat</p>
            <p className="text-sm font-bold text-[#142B45] mt-1">
              {device.lastHeartbeat}
            </p>
          </div>
        </div>
      </div>

      {/* Paired Citizen & Diagnostics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 space-y-4">
          <h2 className="text-sm font-bold text-[#142B45] uppercase tracking-wider">
            Paired Citizen Profile
          </h2>

          {device.assignedUserName ? (
            <div className="p-4 rounded-xl bg-[#F7F9FC] border border-[#E2E8F0] space-y-2 text-xs">
              <p className="text-sm font-bold text-[#142B45]">
                {device.assignedUserName}
              </p>
              <p className="text-[#64748B]">
                Registered Contact: {device.assignedUserPhone}
              </p>
              <p className="text-[#64748B]">Paired Date: {device.pairedAt}</p>
              <p className="text-[#51439A] font-semibold pt-1">
                Last Known Location: {device.lastKnownLocation}
              </p>
            </div>
          ) : (
            <p className="text-xs text-[#64748B] italic">
              Unassigned device in inventory depot.
            </p>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 space-y-4">
          <h2 className="text-sm font-bold text-[#142B45] uppercase tracking-wider">
            Diagnostic Flags & Configuration
          </h2>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between py-1 border-b border-[#F1F5F9]">
              <span className="text-[#64748B]">
                Fall Detection Accelerometer
              </span>
              <span className="font-semibold text-emerald-700">
                {device.features.fallDetection
                  ? "Active & Calibrated"
                  : "Disabled"}
              </span>
            </div>

            <div className="flex items-center justify-between py-1 border-b border-[#F1F5F9]">
              <span className="text-[#64748B]">Continuous Optical Pulse</span>
              <span className="font-semibold text-[#142B45]">
                {device.features.continuousHR
                  ? "Continuous Stream"
                  : "Periodic"}
              </span>
            </div>

            <div className="flex items-center justify-between py-1 border-b border-[#F1F5F9]">
              <span className="text-[#64748B]">Emergency Haptic Buzzer</span>
              <span className="font-semibold text-[#142B45]">
                {device.features.hapticStrength} Intensity
              </span>
            </div>

            <div className="flex items-center justify-between py-1">
              <span className="text-[#64748B]">Silent Panic Override</span>
              <span className="font-semibold text-[#51439A]">
                {device.features.silentPanicEnabled ? "Enabled" : "Disabled"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
