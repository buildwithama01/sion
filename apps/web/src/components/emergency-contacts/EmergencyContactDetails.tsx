"use client";

import { AppButton } from "@/components/common/AppButton";
import { SlideOver } from "@/components/common/SlideOver";
import type { CitizenEmergencyContactEntry } from "@/types/emergencyContact";

export interface EmergencyContactDetailsProps {
  contact: CitizenEmergencyContactEntry | null;
  isOpen?: boolean;
  onClose: () => void;
}

export function EmergencyContactDetails({
  contact,
  isOpen = true,
  onClose,
}: EmergencyContactDetailsProps) {
  if (!contact) return null;

  return (
    <SlideOver
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-[#142B45]">
            Contact Preview
          </span>
          <span className="text-xs font-urbanist text-[#51439A] bg-[#51439A]/10 px-2 py-0.5 rounded-lg">
            {contact.id}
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
                  {contact.contactName}
                </h1>
              </div>
            </div>
          </div>

          {/* 4-Column KPI Stats Strip */}
          <div className="rounded-2xl  bg-white p-4 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
            <div className="pb-3 sm:pb-0 sm:px-3 first:pl-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                PRIORITY TIER
              </p>
              <p className="text-base sm:text-lg font-bold text-[#E83F5D] mt-0.5">
                {contact.isPrimary ? "Tier 1 Primary" : "Tier 2 Alternate"}
              </p>
            </div>

            <div className="py-3 sm:py-0 sm:px-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                VERIFICATION
              </p>
              <div className="mt-1">
                <span
                  className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-md ${
                    contact.verifiedStatus === "verified"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      contact.verifiedStatus === "verified"
                        ? "bg-emerald-500"
                        : "bg-amber-500"
                    }`}
                  />
                  {contact.verifiedStatus === "verified"
                    ? "Verified"
                    : "Pending"}
                </span>
              </div>
            </div>

            <div className="py-3 sm:py-0 sm:px-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                AUTHORIZATION
              </p>
              <p className="text-xs sm:text-sm font-bold text-[#142B45] mt-1 truncate">
                {contact.authorizationTier}
              </p>
            </div>

            <div className="pt-3 sm:pt-0 sm:px-3 last:pr-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                CITIZEN BAND
              </p>
              <p className="text-xs sm:text-sm  font-urbanist font-bold text-[#51439A] mt-1 truncate">
                {contact.citizenSafeBandId || "Unpaired"}
              </p>
            </div>
          </div>

          {/* Contact Details (2-Column Key-Value Grid) */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#142B45]">
              Emergency Contact Details
            </h3>
            <div className="rounded-2xl  bg-[#F7F9FC]/60 p-4 grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6 text-xs sm:text-sm">
              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Contact Person
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  {contact.contactName}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Family / Kin Relationship
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  {contact.relationship}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Direct Emergency Phone
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  {contact.contactPhone}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Designated Citizen
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  {contact.citizenName} ({contact.citizenId})
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Citizen Wearable Beacon
                </span>
                <span className="font-urbanist text-[#51439A] font-semibold mt-0.5 block">
                  {contact.citizenSafeBandId || "None"}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Dispatch Notification Access
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  Auto-Call &amp; SMS Broadcast on SOS
                </span>
              </div>
            </div>
          </div>

          {/* Active Escalation Protocol Card */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#142B45]">
                Active SOS Escalation Protocol
              </h3>
            </div>

            <div className="rounded-2xl  bg-white p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-urbanist text-xs font-bold text-[#51439A] flex items-center gap-1.5">
                  EMERGENCY BROADCAST ROUTING
                </span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-200">
                  Ready &amp; Verified
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-[#E2E8F0] text-xs">
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    Trigger Event
                  </span>
                  <span className="font-semibold text-[#142B45]">
                    SafeBand SOS
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    Action Time
                  </span>
                  <span className="font-semibold text-emerald-600">
                    Immediate (&lt;10s)
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    SMS Gateway
                  </span>
                  <span className="font-semibold text-[#142B45]">
                    Enabled (Telco API)
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    Voice Ring
                  </span>
                  <span className="font-semibold text-[#142B45]">
                    Priority Hunt
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Legal / Medical Consent */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-[#142B45]">
              Medical Escort Authorization
            </h3>
            <div className="p-4 rounded-2xl  bg-[#F8FAFC]">
              <p className="text-xs sm:text-sm text-[#142B45] leading-relaxed">
                Authorized by citizen under SION Public Safety Act. In the event
                of an SOS activation, emergency response crews will transmit
                live GPS coordinates and dispatch status directly to this
                contact.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="shrink-0 border-t border-[#E2E8F0] bg-[#F7F9FC] p-4 flex gap-2">
          <AppButton
            variant="secondary"
            size="md"
            className="flex-1"
            onClick={onClose}
          >
            Close Preview
          </AppButton>
        </div>
      </div>
    </SlideOver>
  );
}

export default EmergencyContactDetails;
