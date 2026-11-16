"use client";

import React, { useState } from "react";
import {
  Watch,
  Battery,
  Heart,
  Bluetooth,
  User,
  MapPin,
  Eye,
  AlertTriangle,
  RotateCw,
} from "lucide-react";
import { DeviceStatusBadge } from "@/components/safebands/DeviceStatusBadge";
import { Pagination } from "@/components/common/Pagination";
import type { SafeBandDevice } from "@/types/safeband";

export interface SafeBandsTableProps {
  devices: SafeBandDevice[];
  selectedId?: string;
  onSelect: (device: SafeBandDevice) => void;
}

export function SafeBandsTable({
  devices,
  selectedId,
  onSelect,
}: SafeBandsTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  if (devices.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-[#E2E8F0] py-20 px-4 text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#F7F9FC] flex items-center justify-center mx-auto mb-3">
          <Watch className="w-7 h-7 text-[#94A3B8]" />
        </div>
        <p className="text-sm font-semibold text-[#142B45]">
          No SafeBand devices found
        </p>
        <p className="text-xs text-[#64748B] mt-1">
          Adjust search criteria or connect a new wearable beacon.
        </p>
      </div>
    );
  }

  const totalPages = Math.ceil(devices.length / pageSize) || 1;
  const validCurrentPage = Math.min(currentPage, totalPages);
  const paginatedDevices = devices.slice(
    (validCurrentPage - 1) * pageSize,
    validCurrentPage * pageSize
  );

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden">
      {/* Desktop Header */}
      <div className="hidden lg:grid grid-cols-[1.6fr_1.8fr_1fr_1.2fr_1fr_90px] gap-4 px-5 py-3.5 bg-[#F7F9FC] border-b border-[#E2E8F0] text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]">
        <span>Device ID</span>
        <span>Assigned Citizen</span>
        <span>Contact</span>
        <span>Location</span>
        <span>Hardware Status</span>
        <span className="text-right">Action</span>
      </div>

      {/* Rows */}
      <ul className="divide-y divide-[#F1F5F9]">
        {paginatedDevices.map((band) => {
          const isSelected = selectedId === band.id;

          return (
            <li
              key={band.id}
              onClick={() => onSelect(band)}
              className={`cursor-pointer transition-colors ${
                isSelected ? "bg-[#51439A]/5" : "hover:bg-[#F8FAFC]"
              }`}
            >
              {/* Mobile Card */}
              <div className="lg:hidden p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-[#51439A]/10 text-[#51439A] flex items-center justify-center shrink-0">
                      <Watch className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#142B45] font-urbanist">
                        {band.id}
                      </p>
                      <p className="text-xs text-[#64748B] mt-0.5">
                        {band.assignedUserName ?? "Unassigned Device"}
                      </p>
                    </div>
                  </div>
                  <DeviceStatusBadge status={band.status} />
                </div>
              </div>

              {/* Desktop Row */}
              <div className="hidden lg:grid grid-cols-[1.6fr_1.8fr_1fr_1.2fr_1fr_90px] gap-4 px-5 py-4 items-center">
                {/* ID & Model */}
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#51439A]/10 text-[#51439A] flex items-center justify-center shrink-0">
                    <Watch className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#142B45] font-urbanist truncate">
                      {band.id}
                    </p>
                  </div>
                </div>

                {/* Assigned Citizen */}
                <div className="min-w-0">
                  {band.assignedUserName ? (
                    <div>
                      <p className="text-sm font-bold text-[#142B45] truncate">
                        {band.assignedUserName}
                      </p>
                    </div>
                  ) : (
                    <span className="text-xs text-[#94A3B8] italic">
                      Unassigned Device
                    </span>
                  )}
                </div>

                {/* Battery & Vitals */}
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#142B45]">
                    <p className="text-xs text-[#64748B] truncate mt-0.5 font-urbanist">
                      {band.assignedUserPhone}
                    </p>
                  </div>
                </div>

                {/* Location / Heartbeat */}
                <div className="min-w-0 text-xs text-[#64748B]">
                  <p className="truncate text-[#142B45] font-medium">
                    {band.lastKnownLocation}
                  </p>
                </div>

                {/* Hardware Status */}
                <div>
                  <DeviceStatusBadge status={band.status} />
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
        totalItems={devices.length}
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

export default SafeBandsTable;
