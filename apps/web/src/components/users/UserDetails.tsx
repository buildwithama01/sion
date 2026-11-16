"use client";

import { AppButton } from "@/components/common/AppButton";
import { SlideOver } from "@/components/common/SlideOver";
import { UserStatusBadge } from "@/components/users/UserStatusBadge";
import type { UserItem, UserStatus } from "@/types/user";
import { BadgeCheck, Watch } from "lucide-react";
import { useState } from "react";

export interface UserDetailsProps {
  user: UserItem | null;
  isOpen?: boolean;
  onClose: () => void;
  onStatusChange: (id: string, newStatus: UserStatus) => void;
}

export function UserDetails({
  user,
  isOpen = true,
  onClose,
  onStatusChange,
}: UserDetailsProps) {
  const [updating, setUpdating] = useState(false);

  if (!user) return null;

  const handleToggleSuspend = () => {
    setUpdating(true);
    const targetStatus: UserStatus =
      user.status === "suspended" ? "active" : "suspended";
    setTimeout(() => {
      onStatusChange(user.id, targetStatus);
      setUpdating(false);
    }, 400);
  };

  return (
    <SlideOver
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2">
          <span className=" text-lg font-bold text-[#142B45]">
            Citizen Preview
          </span>
          <span className="text-xs font-urbanist text-[#51439A] bg-[#51439A]/10 px-2 py-0.5 rounded-lg">
            {user.id}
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
                  {user.name}
                </h1>
                {user.isVerified && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <BadgeCheck className="w-3.5 h-3.5 text-emerald-600" />
                    Verified Citizen
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* 4-Column KPI Stats Strip */}
          <div className="rounded-2xl bg-white p-4 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0] ">
            <div className="pb-3 sm:pb-0 sm:px-3 first:pl-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                REPORTS FILED
              </p>
              <p className="text-base sm:text-lg font-bold text-[#142B45] mt-0.5">
                {user.reportsSubmitted} Cases
              </p>
            </div>

            <div className="py-3 sm:py-0 sm:px-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                SAFEBAND
              </p>
              <p className="text-base sm:text-lg font-bold text-[#51439A] font-urbanist mt-0.5 truncate">
                {user.hasSafeBand ? user.safeBandId : "Unpaired"}
              </p>
            </div>

            <div className="py-3 sm:py-0 sm:px-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                JOINED DATE
              </p>
              <p className="text-xs sm:text-sm font-bold text-[#142B45] mt-1 truncate">
                {user.joinedDate}
              </p>
            </div>

            <div className="pt-3 sm:pt-0 sm:px-3 last:pr-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                ACCOUNT STATUS
              </p>
              <div className="mt-0.5">
                <UserStatusBadge status={user.status} />
              </div>
            </div>
          </div>

          {/* Citizen Details (2-Column Key-Value Grid) */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#142B45]">
              Citizen Profile Details
            </h3>
            <div className="rounded-2xl bg-[#F7F9FC]/60 p-4 grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6 text-xs sm:text-sm">
              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Official Phone Number
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  {user.phone}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Email Address
                </span>
                <span className="text-[#51439A] font-semibold mt-0.5 block truncate">
                  {user.email}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Primary Location / Residence
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  {user.location}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  SafeBand Hardware Pairing
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  {user.hasSafeBand
                    ? `${user.safeBandId} (Active)`
                    : "Not Paired"}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Identity Verification Tier
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  {user.isVerified
                    ? "NIN & Phone Verified"
                    : "Pending Verification"}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Emergency Escalation
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  1 Authorized Contact Configured
                </span>
              </div>
            </div>
          </div>

          {/* Active Highlight Card */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#142B45]">
                Wearable Hardware Status
              </h3>
            </div>

            <div className="rounded-2xl bg-white p-4 space-y-3 ">
              <div className="flex items-center justify-between">
                <span className="font-urbanist text-xs font-bold text-[#51439A] flex items-center gap-1.5">
                  <Watch className="w-4 h-4 text-[#51439A]" />
                  {user.hasSafeBand
                    ? `PAIRED BEACON ${user.safeBandId}`
                    : "NO DEVICE LINKED"}
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    user.hasSafeBand
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {user.hasSafeBand ? "Online & Paired" : "Unpaired"}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-[#E2E8F0] text-xs">
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    Telemetry
                  </span>
                  <span className="font-semibold text-[#142B45]">
                    {user.hasSafeBand ? "BLE Heartbeat OK" : "—"}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    Distress Mode
                  </span>
                  <span className="font-semibold text-emerald-600">
                    Standby (Ready)
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    Last Sync
                  </span>
                  <span className="font-semibold text-[#142B45]">
                    10 mins ago
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    Battery
                  </span>
                  <span className="font-semibold text-[#142B45]">
                    {user.hasSafeBand ? "86% Normal" : "—"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Medical & Emergency Notes */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-[#142B45]">
              Safety &amp; Medical Notes
            </h3>
            <div className="p-4 rounded-2xl bg-[#F8FAFC]">
              <p className="text-xs sm:text-sm text-[#142B45] leading-relaxed">
                Citizen has opted into automatic fall detection and SafeBand SOS
                dispatching. No known medical contraindications recorded.
              </p>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="shrink-0 border-t border-[#E2E8F0] bg-[#F7F9FC] p-4 flex flex-col gap-2">
          {user.status === "suspended" ? (
            <AppButton
              variant="primary"
              size="md"
              className="w-full !shadow-none rounded-full"
              isLoading={updating}
              onClick={handleToggleSuspend}
            >
              Reactivate Citizen Account
            </AppButton>
          ) : (
            <AppButton
              variant="danger"
              size="md"
              className="w-full !shadow-none rounded-full"
              isLoading={updating}
              onClick={handleToggleSuspend}
            >
              Suspend Citizen Account
            </AppButton>
          )}
        </div>
      </div>
    </SlideOver>
  );
}

export default UserDetails;
