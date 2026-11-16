"use client";

import { Pagination } from "@/components/common/Pagination";
import { SOSStatusBadge } from "@/components/emergencies/SOSStatusBadge";
import type { SOSEvent, SOSTriggerType } from "@/types/sos";
import { Eye, ShieldAlert } from "lucide-react";
import { useState } from "react";

export interface SOSEventsTableProps {
  events: SOSEvent[];
  selectedId?: string;
  onSelect: (event: SOSEvent) => void;
}

const TRIGGER_BADGES: Record<
  SOSTriggerType,
  { label: string; bg: string; text: string }
> = {
  manual: {
    label: "Manual Press",
    bg: "bg-[#E83F5D]/10",
    text: "text-[#E83F5D]",
  },
  auto: {
    label: "Abnormal Vitals",
    bg: "bg-[#F0783C]/10",
    text: "text-[#F0783C]",
  },
  fall: {
    label: "Fall Detected",
    bg: "bg-amber-50",
    text: "text-amber-700",
  },
  silent_panic: {
    label: "Silent Panic",
    bg: "bg-[#51439A]/10",
    text: "text-[#51439A]",
  },
};

export function SOSEventsTable({
  events,
  selectedId,
  onSelect,
}: SOSEventsTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  if (events.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-[#E2E8F0] py-20 px-4 text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#F7F9FC] flex items-center justify-center mx-auto mb-3">
          <ShieldAlert className="w-7 h-7 text-[#94A3B8]" />
        </div>
        <p className="text-sm font-semibold text-[#142B45]">
          No active emergency activations
        </p>
        <p className="text-xs text-[#64748B] mt-1">
          SafeBand triggers, manual alerts, and vital alarms will populate here.
        </p>
      </div>
    );
  }

  const totalPages = Math.ceil(events.length / pageSize) || 1;
  const validCurrentPage = Math.min(currentPage, totalPages);
  const paginatedEvents = events.slice(
    (validCurrentPage - 1) * pageSize,
    validCurrentPage * pageSize,
  );

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden">
      {/* Desktop Header */}
      <div className="hidden lg:grid grid-cols-[1.1fr_0.85fr_0.8fr_1.6fr_0.9fr_80px] gap-3 px-5 py-3.5 bg-[#F7F9FC] border-b border-[#E2E8F0] text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]">
        <span>Citizen</span>
        <span>Trigger</span>
        <span>Location</span>
        <span>Trigger Details</span>
        <span>Status</span>
        <span className="text-right">Action</span>
      </div>

      {/* Rows */}
      <ul className="divide-y divide-[#F1F5F9]">
        {paginatedEvents.map((sos) => {
          const isSelected = selectedId === sos.id;
          const trigger = TRIGGER_BADGES[sos.triggerType];
          const triggerDetails = sos.notes ?? "—";
          const location = sos.location ?? "Unknown Location";
          const fullTriggerDetails = `${sos.trackingId ? `${sos.trackingId} • ` : ""}${triggerDetails}`;

          return (
            <li
              key={sos.id}
              onClick={() => onSelect(sos)}
              className={`cursor-pointer transition-colors ${
                isSelected ? "bg-[#51439A]/5" : "hover:bg-[#F8FAFC]"
              }`}
            >
              {/* Mobile Card */}
              <div className="lg:hidden p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-[#142B45]">
                      {sos.userName}
                    </p>
                    <p className="text-xs text-[#64748B] mt-0.5">{location}</p>
                  </div>
                </div>

                <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 text-xs">
                  <span className={`font-semibold text-[11px] ${trigger.text}`}>
                    {trigger.label}
                  </span>
                  <SOSStatusBadge status={sos.status} showDot={false} />
                </div>
              </div>

              {/* Desktop Row */}
              <div className="hidden lg:grid grid-cols-[1.1fr_0.85fr_0.8fr_1.6fr_0.9fr_80px] gap-3 px-5 py-4 items-center">
                {/* Citizen */}
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#142B45] truncate">
                    {sos.userName}
                  </p>
                </div>

                {/* Trigger */}
                <div className="min-w-0">
                  <span className={`text-[11px] font-bold ${trigger.text}`}>
                    {trigger.label}
                  </span>
                </div>

                {/* Location */}
                <div className="min-w-0">
                  <div
                    className="max-w-36 truncate text-xs text-[#142B45]"
                    title={sos.location}
                  >
                    <span>{location}</span>
                  </div>
                </div>

                {/* Trigger Details */}
                <div
                  className="min-w-0 max-w-56 truncate text-xs text-[#64748B] font-urbanist"
                  title={fullTriggerDetails}
                >
                  <p className="truncate">{triggerDetails}</p>
                </div>

                {/* Status */}
                <div>
                  <SOSStatusBadge status={sos.status} showDot={false} />
                </div>

                {/* Action */}
                <div className="flex justify-end">
                  <button className="flex items-center gap-1 text-xs font-semibold text-[#51439A] hover:underline px-2.5 py-1 rounded-lg transition-colors">
                    <Eye className="w-3.5 h-3.5" />
                    Inspect
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Pagination Footer */}
      <Pagination
        currentPage={validCurrentPage}
        totalPages={totalPages}
        totalItems={events.length}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        onPageSizeChange={(newSize) => {
          setPageSize(newSize);
          setCurrentPage(1);
        }}
      />
    </div>
  );
}

export default SOSEventsTable;
