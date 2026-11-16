"use client";

import { Pagination } from "@/components/common/Pagination";
import { RoleBadge } from "@/components/staff/RoleBadge";
import type { StaffMember } from "@/types/admin";
import { BadgeCheck, Eye, UserCog } from "lucide-react";
import { useState } from "react";

export interface StaffTableProps {
  staff: StaffMember[];
  selectedId?: string;
  onSelect: (member: StaffMember) => void;
}

export function StaffTable({ staff, selectedId, onSelect }: StaffTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  if (staff.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-[#E2E8F0] py-20 px-4 text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#F7F9FC] flex items-center justify-center mx-auto mb-3">
          <UserCog className="w-7 h-7 text-[#94A3B8]" />
        </div>
        <p className="text-sm font-semibold text-[#142B45]">
          No administrative staff records found
        </p>
        <p className="text-xs text-[#64748B] mt-1">
          Invite officers and dispatch coordinators to manage SION.
        </p>
      </div>
    );
  }

  const totalPages = Math.ceil(staff.length / pageSize) || 1;
  const validCurrentPage = Math.min(currentPage, totalPages);
  const paginatedStaff = staff.slice(
    (validCurrentPage - 1) * pageSize,
    validCurrentPage * pageSize,
  );

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden">
      {/* Desktop Header */}
      <div className="hidden lg:grid grid-cols-[1.8fr_1.4fr_1.2fr_1.2fr_1fr_90px] gap-4 px-5 py-3.5 bg-[#F7F9FC] border-b border-[#E2E8F0] text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]">
        <span>Staff Member</span>
        <span>Administrative Role</span>
        <span>Department</span>
        <span>Jurisdiction Zone</span>
        <span>Account Status</span>
        <span className="text-right">Action</span>
      </div>

      {/* Rows */}
      <ul className="divide-y divide-[#F1F5F9]">
        {paginatedStaff.map((member) => {
          const isSelected = selectedId === member.id;

          return (
            <li
              key={member.id}
              onClick={() => onSelect(member)}
              className={`cursor-pointer transition-colors ${
                isSelected ? "bg-[#51439A]/5" : "hover:bg-[#F8FAFC]"
              }`}
            >
              {/* Mobile Card */}
              <div className="lg:hidden p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-[#51439A]/10 text-[#51439A] font-bold text-sm flex items-center justify-center shrink-0">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#142B45]">
                        {member.name}
                      </p>
                      <p className="text-xs text-[#64748B] mt-0.5">
                        {member.email}
                      </p>
                    </div>
                  </div>
                  <RoleBadge status={member.status} />
                </div>

                <div className="flex items-center justify-between text-xs text-[#64748B] pt-2 border-t border-[#F1F5F9]">
                  <RoleBadge role={member.role} />
                  <span>{member.department}</span>
                </div>
              </div>

              {/* Desktop Row */}
              <div className="hidden lg:grid grid-cols-[1.8fr_1.4fr_1.2fr_1.2fr_1fr_90px] gap-4 px-5 py-4 items-center">
                {/* Staff Member */}
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#51439A]/10 text-[#51439A] font-bold text-xs flex items-center justify-center shrink-0">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#142B45] truncate">
                      {member.name}
                    </p>
                    <div className="flex items-center gap-1.5 text-xs text-[#64748B] mt-0.5">
                      <span className="truncate">{member.email}</span>
                      {member.twoFactorEnabled && (
                        <BadgeCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Role */}
                <div>
                  <RoleBadge role={member.role} />
                </div>

                {/* Department */}
                <div className="min-w-0 text-xs font-semibold text-[#142B45] truncate">
                  {member.department}
                </div>

                {/* Jurisdiction */}
                <div className="min-w-0 text-xs text-[#64748B] truncate">
                  {member.assignedJurisdiction}
                </div>

                {/* Status */}
                <div>
                  <RoleBadge status={member.status} />
                </div>

                {/* Action */}
                <div className="flex justify-end">
                  <button
                    type="button"
                    aria-label={`Manage ${member.name}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      onSelect(member);
                    }}
                    className="flex items-center gap-1 text-xs font-semibold text-[#51439A] hover:underline px-2.5 py-1 rounded-lg transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Manage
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
        totalItems={staff.length}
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

export default StaffTable;
