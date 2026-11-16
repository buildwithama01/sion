"use client";

import { Pagination } from "@/components/common/Pagination";
import { UserStatusBadge } from "@/components/users/UserStatusBadge";
import type { UserItem } from "@/types/user";
import { BadgeCheck, Eye, Mail, Phone, User, Watch } from "lucide-react";
import { useState } from "react";

export interface UsersTableProps {
  users: UserItem[];
  selectedId?: string;
  onSelect: (user: UserItem) => void;
  onToggleSuspend?: (user: UserItem) => void;
}

export function UsersTable({
  users,
  selectedId,
  onSelect,
  onToggleSuspend,
}: UsersTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  if (users.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-[#E2E8F0] py-20 px-4 text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#F7F9FC] flex items-center justify-center mx-auto mb-3">
          <User className="w-7 h-7 text-[#94A3B8]" />
        </div>
        <p className="text-sm font-semibold text-[#142B45]">
          No registered citizens found
        </p>
        <p className="text-xs text-[#64748B] mt-1">
          Adjust your search terms or verification filter.
        </p>
      </div>
    );
  }

  const totalPages = Math.ceil(users.length / pageSize) || 1;
  const validCurrentPage = Math.min(currentPage, totalPages);
  const paginatedUsers = users.slice(
    (validCurrentPage - 1) * pageSize,
    validCurrentPage * pageSize,
  );

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden">
      {/* Desktop Header */}
      <div className="hidden lg:grid grid-cols-[1.8fr_1.2fr_1fr_1.2fr_1fr_90px] gap-4 px-5 py-3.5 bg-[#F7F9FC] border-b border-[#E2E8F0] text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]">
        <span>Citizen Information</span>
        <span>Contact Credentials</span>
        <span>SafeBand ID</span>
        <span>Activity & Reports</span>
        <span>Status</span>
        <span className="text-right">Action</span>
      </div>

      {/* Rows */}
      <ul className="divide-y divide-[#F1F5F9]">
        {paginatedUsers.map((user) => {
          const isSelected = selectedId === user.id;

          return (
            <li
              key={user.id}
              onClick={() => onSelect(user)}
              className={`cursor-pointer transition-colors ${
                isSelected ? "bg-[#51439A]/5" : "hover:bg-[#F8FAFC]"
              }`}
            >
              {/* Mobile Card */}
              <div className="lg:hidden p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-[#51439A]/10 text-[#51439A] font-bold text-sm flex items-center justify-center shrink-0">
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <p className="text-sm font-bold text-[#142B45]">
                          {user.name}
                        </p>
                        {user.isVerified && (
                          <BadgeCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-[#64748B] flex items-center gap-1 mt-0.5">
                        <Phone className="w-3 h-3 text-[#94A3B8]" />
                        {user.phone}
                      </p>
                    </div>
                  </div>
                  <UserStatusBadge status={user.status} />
                </div>
              </div>

              {/* Desktop Row */}
              <div className="hidden lg:grid grid-cols-[1.8fr_1.2fr_1fr_1.2fr_1fr_90px] gap-4 px-5 py-4 items-center">
                {/* Citizen */}
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#51439A]/10 text-[#51439A] font-bold text-xs flex items-center justify-center shrink-0">
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-bold text-[#142B45] truncate">
                        {user.name}
                      </p>
                      {user.isVerified && (
                        <BadgeCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Contact */}
                <div className="min-w-0">
                  <div className="flex items-center gap-1 text-xs text-[#142B45] truncate">
                    <Phone className="w-3 h-3 text-[#64748B] shrink-0" />
                    <span>{user.phone}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-[#64748B] mt-0.5 truncate">
                    <Mail className="w-3 h-3 text-[#64748B] shrink-0" />
                    <span className="truncate">{user.email}</span>
                  </div>
                </div>

                {/* SafeBand */}
                <div>
                  {user.hasSafeBand ? (
                    <div className="flex items-center gap-1.5">
                      <span className="p-1 rounded-md bg-[#51439A]/10 text-[#51439A]">
                        <Watch className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-xs font-urbanist font-bold text-[#51439A]">
                        {user.safeBandId}
                      </span>
                    </div>
                  ) : (
                    <span className="text-xs text-[#94A3B8] font-urbanist">
                      Unpaired
                    </span>
                  )}
                </div>

                {/* Activity & Reports */}
                <div className="text-xs text-[#64748B]">
                  <p>
                    <span className="font-bold text-[#142B45]">
                      {user.reportsSubmitted}
                    </span>{" "}
                    Reports
                  </p>
                </div>

                {/* Status */}
                <div>
                  <UserStatusBadge status={user.status} />
                </div>

                {/* Action */}
                <div className="flex justify-end">
                  <button className="flex items-center gap-1 text-xs font-semibold text-[#51439A] hover:underline px-2.5 py-1 rounded-lg transition-colors">
                    <Eye className="w-3.5 h-3.5" />
                    Profile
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
        totalItems={users.length}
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

export default UsersTable;
