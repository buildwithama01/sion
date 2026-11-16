"use client";

import { AlertStatusBadge } from "@/components/alerts/AlertStatusBadge";
import { Pagination } from "@/components/common/Pagination";
import type { AlertData } from "@/types/alert";
import { Eye, Radio, Users } from "lucide-react";
import { useState } from "react";

export interface AlertsTableProps {
  alerts: AlertData[];
  selectedId?: string;
  onSelect: (alert: AlertData) => void;
  onRetract?: (alert: AlertData) => void;
}

export function AlertsTable({
  alerts,
  selectedId,
  onSelect,
  onRetract,
}: AlertsTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  if (alerts.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-[#E2E8F0] py-20 px-4 text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#F7F9FC] flex items-center justify-center mx-auto mb-3">
          <Radio className="w-7 h-7 text-[#94A3B8]" />
        </div>
        <p className="text-sm font-semibold text-[#142B45]">
          No public safety alerts found
        </p>
        <p className="text-xs text-[#64748B] mt-1">
          Create and dispatch high-priority notifications to SION citizens.
        </p>
      </div>
    );
  }

  const totalPages = Math.ceil(alerts.length / pageSize) || 1;
  const validCurrentPage = Math.min(currentPage, totalPages);
  const paginatedAlerts = alerts.slice(
    (validCurrentPage - 1) * pageSize,
    validCurrentPage * pageSize,
  );

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden">
      {/* Desktop Header */}
      <div className="hidden lg:grid grid-cols-[1.2fr_2fr_1.2fr_1fr_1fr_100px] gap-4 px-5 py-3.5 bg-[#F7F9FC] border-b border-[#E2E8F0] text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]">
        <span>Category</span>
        <span>Title</span>
        <span>Location</span>
        <span>Reach</span>
        <span>Status</span>
        <span className="text-right">Action</span>
      </div>

      {/* Rows */}
      <ul className="divide-y divide-[#F1F5F9]">
        {paginatedAlerts.map((item) => {
          const isSelected = selectedId === item.id;

          return (
            <li
              key={item.id}
              onClick={() => onSelect(item)}
              className={`cursor-pointer transition-colors ${
                isSelected ? "bg-[#51439A]/5" : "hover:bg-[#F8FAFC]"
              }`}
            >
              {/* Mobile Card */}
              <div className="lg:hidden p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <AlertStatusBadge severity={item.severity} />
                    </div>
                    <p className="text-sm font-bold text-[#142B45] line-clamp-2">
                      {item.title}
                    </p>
                  </div>
                  <AlertStatusBadge status={item.status} />
                </div>

                <div className="flex items-center justify-between text-xs text-[#64748B] pt-2">
                  {item.reachCount ? (
                    <span className="flex items-center gap-1 font-semibold text-[#51439A]">
                      <Users className="w-3.5 h-3.5" />
                      {item.reachCount.toLocaleString()} Citizens
                    </span>
                  ) : (
                    <span>Pending dispatch</span>
                  )}
                  <span>{item.status === "draft" ? "Draft" : "Live"}</span>
                </div>
              </div>

              {/* Desktop Row */}
              <div className="hidden lg:grid grid-cols-[1.2fr_2fr_1.2fr_1fr_1fr_100px] gap-4 px-5 py-4 items-center">
                {/* ID & Category */}
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <AlertStatusBadge severity={item.severity} />
                  </div>
                </div>

                {/* Title & Description preview */}
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#142B45] truncate">
                    {item.title}
                  </p>
                </div>

                {/* Location */}
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs text-[#142B45]">
                    <span className="truncate">{item.location}</span>
                  </div>
                </div>

                {/* Reach */}
                <div className="min-w-0">
                  {item.reachCount ? (
                    <div className="flex items-center gap-1 text-xs font-bold text-[#51439A]">
                      <Users className="w-3.5 h-3.5" />
                      <span>{item.reachCount.toLocaleString()} Citizens</span>
                    </div>
                  ) : (
                    <span className="text-xs text-[#94A3B8]">Pending</span>
                  )}
                </div>

                {/* Status */}
                <div>
                  <AlertStatusBadge status={item.status} />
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
        totalItems={alerts.length}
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

export default AlertsTable;
