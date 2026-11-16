"use client";

import React, { useState } from "react";
import { Check, Clock, AlertCircle } from "lucide-react";
import { AppButton } from "@/components/common/AppButton";
import type { ReportStatus } from "@/types/report";

export interface ReportStatusControlProps {
  currentStatus: ReportStatus;
  onUpdateStatus: (status: ReportStatus) => void;
  isLoading?: boolean;
}

export function ReportStatusControl({
  currentStatus,
  onUpdateStatus,
  isLoading = false,
}: ReportStatusControlProps) {
  const [selected, setSelected] = useState<ReportStatus>(currentStatus);

  const statuses: { id: ReportStatus; label: string; desc: string }[] = [
    {
      id: "submitted",
      label: "Submitted",
      desc: "Initial report received and logged into queue.",
    },
    {
      id: "investigating",
      label: "Investigating",
      desc: "Emergency field officers and dispatch actively reviewing.",
    },
    {
      id: "resolved",
      label: "Resolved",
      desc: "Incident addressed, contained, or marked completed.",
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-[#142B45]">
            Incident Status Workflow
          </h3>
          <p className="text-xs text-[#64748B] mt-0.5">
            Synchronize progress with the mobile citizen view
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        {statuses.map((s) => {
          const isCurrent = currentStatus === s.id;
          const isSelected = selected === s.id;

          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelected(s.id)}
              className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                isSelected
                  ? "border-[#51439A] bg-[#51439A]/5 ring-2 ring-[#51439A]/20"
                  : "border-[#E2E8F0] hover:bg-[#F7F9FC]"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-[#142B45]">
                  {s.label}
                </span>
                {isCurrent && (
                  <span className="text-[10px] bg-[#51439A] text-white px-1.5 py-0.5 rounded font-semibold">
                    Current
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#64748B] leading-snug">
                {s.desc}
              </p>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9]">
        <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
          <AlertCircle className="w-4 h-4 text-[#F0783C]" />
          <span>Mobile user receives push notifications on update.</span>
        </div>
        <AppButton
          variant="primary"
          size="sm"
          isLoading={isLoading}
          disabled={selected === currentStatus}
          onClick={() => onUpdateStatus(selected)}
        >
          Confirm Status Update
        </AppButton>
      </div>
    </div>
  );
}

export default ReportStatusControl;
