"use client";

import React, { useState } from "react";
import { MapPin, Image as ImageIcon, Video, Eye } from "lucide-react";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Pagination } from "@/components/common/Pagination";
import type { ReportData } from "@/types/report";

export interface ReportsTableProps {
  reports: ReportData[];
  onSelect: (report: ReportData) => void;
  selectedId?: string;
}

const CATEGORY_COLORS: Record<string, string> = {
  "Road Hazard":       "bg-[#F0783C]/10 text-[#F0783C]",
  "Security Concern":  "bg-[#51439A]/10 text-[#51439A]",
  "Fire Alert":        "bg-[#E83F5D]/10 text-[#E83F5D]",
  "Medical Emergency": "bg-rose-50 text-rose-700",
  "Public Safety":     "bg-[#51439A]/10 text-[#51439A]",
  "Infrastructure":    "bg-amber-50 text-amber-700",
  "Weather & Flood":   "bg-blue-50 text-blue-700",
  "Environmental":     "bg-green-50 text-green-700",
  "Other":             "bg-slate-100 text-slate-600",
};

export function ReportsTable({ reports, onSelect, selectedId }: ReportsTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  if (reports.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-[#E2E8F0] flex flex-col items-center justify-center py-20 text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#F7F9FC] flex items-center justify-center mb-4">
          <ImageIcon className="w-7 h-7 text-[#94A3B8]" />
        </div>
        <p className="text-sm font-semibold text-[#142B45]">No reports found</p>
        <p className="text-xs text-[#64748B] mt-1">Try adjusting your search or filter</p>
      </div>
    );
  }

  const totalPages = Math.ceil(reports.length / pageSize) || 1;
  const validCurrentPage = Math.min(currentPage, totalPages);
  const paginatedReports = reports.slice(
    (validCurrentPage - 1) * pageSize,
    validCurrentPage * pageSize
  );

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden">
      {/* Table Header */}
      <div className="hidden md:grid grid-cols-[1fr_1.8fr_1fr_0.8fr_0.8fr_80px] gap-4 px-5 py-3 bg-[#F7F9FC] border-b border-[#E2E8F0] text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]">
        <span>Tracking ID</span>
        <span>Incident Summary</span>
        <span>Location</span>
        <span>Category</span>
        <span>Status</span>
        <span className="text-right">Action</span>
      </div>

      {/* Rows */}
      <ul className="divide-y divide-[#F1F5F9]">
        {paginatedReports.map((report) => {
          const isSelected = selectedId === report.id;
          const catStyle =
            CATEGORY_COLORS[report.category] ?? "bg-slate-100 text-slate-600";

          return (
            <li
              key={report.id}
              onClick={() => onSelect(report)}
              className={`cursor-pointer transition-colors ${
                isSelected ? "bg-[#51439A]/5" : "hover:bg-[#F8FAFC]"
              }`}
            >
              {/* Mobile Card */}
              <div className="md:hidden p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-urbanist text-xs font-bold text-[#51439A]">
                    {report.trackingId}
                  </span>
                  <StatusBadge variant={report.status} />
                </div>
                <p className="text-sm font-semibold text-[#142B45] line-clamp-2">
                  {report.summary}
                </p>
                <div className="flex items-center justify-between text-xs text-[#64748B] pt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate max-w-[180px]">{report.location}</span>
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${catStyle}`}>
                    {report.category}
                  </span>
                </div>
              </div>

              {/* Desktop Row */}
              <div className="hidden md:grid grid-cols-[1fr_1.8fr_1fr_0.8fr_0.8fr_80px] gap-4 items-center px-5 py-3.5">
                {/* Tracking ID */}
                <div className="min-w-0">
                  <span className="font-urbanist text-sm font-bold text-[#51439A] block truncate">
                    {report.trackingId}
                  </span>
                </div>

                {/* Summary */}
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#142B45] truncate">
                    {report.summary}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    {report.evidenceCount > 0 && (
                      <span className="flex items-center gap-1 text-[11px] text-[#64748B]">
                        <ImageIcon className="w-3 h-3" />
                        {report.evidenceCount}
                      </span>
                    )}
                    {report.hasVideo && (
                      <span className="flex items-center gap-1 text-[11px] text-[#64748B]">
                        <Video className="w-3 h-3" />
                        Video
                      </span>
                    )}
                    {report.isAnonymous && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 font-semibold">
                        Anonymous
                      </span>
                    )}
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-1 text-xs text-[#64748B] min-w-0">
                  <MapPin className="w-3 h-3 shrink-0" />
                  <span className="truncate">{report.location}</span>
                </div>

                {/* Category */}
                <span
                  className={`text-[11px] font-bold px-2.5 py-1 rounded-xl w-fit ${catStyle}`}
                >
                  {report.category}
                </span>

                {/* Status */}
                <StatusBadge variant={report.status} />

                {/* Action */}
                <div className="flex justify-end">
                  <button className="flex items-center gap-1 text-[11px] font-semibold text-[#51439A] hover:underline px-2 py-1 rounded-lg transition-colors">
                    <Eye className="w-3.5 h-3.5" />
                    View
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
        totalItems={reports.length}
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

export default ReportsTable;
