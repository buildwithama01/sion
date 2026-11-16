"use client";

import { AppButton } from "@/components/common/AppButton";
import { CustomDropdown } from "@/components/common/CustomDropdown";
import { useComingSoon } from "@/components/common/Modal";
import { SlideOver } from "@/components/common/SlideOver";
import { RoleBadge } from "@/components/staff/RoleBadge";
import { STAFF_ROLES, StaffMember, StaffRole } from "@/types/admin";
import { Mail, ShieldCheck } from "lucide-react";
import { useState } from "react";

export interface StaffDetailsProps {
  member: StaffMember | null;
  isOpen?: boolean;
  onClose: () => void;
  onRoleChange: (id: string, newRole: StaffRole) => void;
  onToggleSuspend: (id: string) => void;
}

export function StaffDetails({
  member,
  isOpen = true,
  onClose,
  onRoleChange,
  onToggleSuspend,
}: StaffDetailsProps) {
  const showComingSoon = useComingSoon();
  const [updating, setUpdating] = useState(false);
  const [selectedRole, setSelectedRole] = useState<StaffRole>(
    member?.role || "Incident Investigator",
  );

  if (!member) return null;

  const handleRoleUpdate = () => {
    setUpdating(true);
    setTimeout(() => {
      onRoleChange(member.id, selectedRole);
      setUpdating(false);
      showComingSoon("Staff role updates are coming soon.");
    }, 400);
  };

  return (
    <SlideOver
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2">
          <span className=" font-lg font-bold text-[#142B45]">
            Staff Preview
          </span>
          <span className="text-xs font-urbanist text-[#51439A] bg-[#51439A]/10 px-2 py-0.5 rounded-lg">
            {member.id}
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
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#51439A] to-[#E83F5D] p-0.5 shrink-0 shadow-sm">
              <div className="w-full h-full rounded-[14px] bg-[#142B45] flex items-center justify-center text-white text-lg font-bold">
                {member.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h1 className="text-xl font-bold text-[#142B45] truncate">
                  {member.name}
                </h1>
                <RoleBadge role={member.role} />
                <RoleBadge status={member.status} />
              </div>

              <p className="text-xs text-[#64748B] flex items-center gap-1.5 mt-1 truncate">
                <Mail className="w-3.5 h-3.5 text-[#51439A] shrink-0" />
                <span className="truncate">{member.email}</span>
                <span className="text-[#CBD5E1]">•</span>
                <span>{member.phone}</span>
              </p>
            </div>
          </div>

          {/* 4-Column KPI Stats Strip */}
          <div className="rounded-2xl  bg-white p-4 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
            <div className="pb-3 sm:pb-0 sm:px-3 first:pl-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                STAFF ID
              </p>
              <p className="text-base sm:text-lg font-bold text-[#51439A] font-urbanist mt-0.5 truncate">
                {member.id}
              </p>
            </div>

            <div className="py-3 sm:py-0 sm:px-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                DEPARTMENT
              </p>
              <p className="text-xs sm:text-sm font-bold text-[#142B45] mt-1 truncate">
                {member.department}
              </p>
            </div>

            <div className="py-3 sm:py-0 sm:px-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                JURISDICTION
              </p>
              <p className="text-xs sm:text-sm font-bold text-[#142B45] mt-1 truncate">
                {member.assignedJurisdiction}
              </p>
            </div>

            <div className="pt-3 sm:pt-0 sm:px-3 last:pr-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                MFA SECURITY
              </p>
              <p className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-200 mt-1 inline-block">
                {member.twoFactorEnabled ? "2FA Protected" : "Unenrolled"}
              </p>
            </div>
          </div>

          {/* Staff Details (2-Column Key-Value Grid) */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#142B45]">
              Staff Account Credentials
            </h3>
            <div className="rounded-2xl  bg-[#F7F9FC]/60 p-4 grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6 text-xs sm:text-sm">
              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Official Command Email
                </span>
                <span className="text-[#51439A] font-semibold mt-0.5 block truncate">
                  {member.email}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Direct Duty Mobile
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  {member.phone}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Operational Division
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  {member.department}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Assigned Sector / Ward
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  {member.assignedJurisdiction}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Last Login Session
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  {member.lastLogin}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Clearance Level
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  Tier-1 Operational Staff
                </span>
              </div>
            </div>
          </div>

          {/* Active Highlight Card */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#142B45]">
                Active Role Assignment
              </h3>
              <span className="text-xs font-semibold text-[#51439A] cursor-pointer hover:underline">
                View Audit Permissions
              </span>
            </div>

            <div className="rounded-2xl  bg-white p-4 space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="font-urbanist text-xs font-bold text-[#51439A] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#51439A]" />
                  CLEARANCE PROFILE #{member.id}
                </span>
                <RoleBadge role={member.role} />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-[#E2E8F0] text-xs">
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    Session Auth
                  </span>
                  <span className="font-semibold text-emerald-600">
                    Active Token
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    SafeBand Hub
                  </span>
                  <span className="font-semibold text-[#142B45]">
                    Read / Triage
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    Incident DB
                  </span>
                  <span className="font-semibold text-[#142B45]">
                    Full Edit
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    Broadcast Auth
                  </span>
                  <span className="font-semibold text-[#142B45]">
                    Tier 2 Verified
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Role Change Selector */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#142B45]">
              Reassign Administrative Role
            </h3>
            <div className="p-4 rounded-2xl  bg-[#F8FAFC] space-y-2">
              <label className="block text-xs font-bold text-[#64748B] uppercase tracking-wider">
                Select Administrative Role
              </label>
              <CustomDropdown
                value={selectedRole}
                onChange={setSelectedRole}
                options={STAFF_ROLES.map((role) => ({
                  label: role.role,
                  value: role.role,
                  description: role.desc,
                }))}
                className="w-full"
                buttonClassName="w-full bg-white"
              />
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="shrink-0 border-t border-[#E2E8F0] bg-[#F7F9FC] p-4 flex gap-2">
          <AppButton
            variant="primary"
            size="md"
            className="flex-1"
            isLoading={updating}
            onClick={handleRoleUpdate}
          >
            Update Role Clearance
          </AppButton>
          <AppButton
            variant={member.status === "suspended" ? "secondary" : "danger"}
            size="md"
            onClick={() => onToggleSuspend(member.id)}
          >
            {member.status === "suspended" ? "Unsuspend" : "Suspend Staff"}
          </AppButton>
        </div>
      </div>
    </SlideOver>
  );
}

export default StaffDetails;
