"use client";

import { AppButton } from "@/components/common/AppButton";
import { useComingSoon } from "@/components/common/Modal";
import {
  SearchFilterBar,
  type SearchFilterOption,
} from "@/components/common/SearchFilterBar";
import { SlideOver } from "@/components/common/SlideOver";
import { ReportStatusCard } from "@/components/reports/ReportStatusCard";
import { StaffDetails } from "@/components/staff/StaffDetails";
import { StaffForm } from "@/components/staff/StaffForm";
import { StaffTable } from "@/components/staff/StaffTable";
import { MOCK_STAFF, StaffMember, StaffRole, StaffStatus } from "@/types/admin";
import {
  Download,
  Radio,
  SearchAlert,
  UserCog,
  UserPlus,
  UserStar,
} from "lucide-react";
import { useMemo, useState } from "react";

type StaffFilterOption = "all" | StaffRole;

const STAFF_FILTER_OPTIONS: readonly SearchFilterOption<StaffFilterOption>[] = [
  { label: "All Roles", value: "all" },
  {
    label: "Super Admins",
    value: "Admin",
    activeClassName: "bg-[#51439A] text-white",
  },
  {
    label: "Dispatchers",
    value: "Emergency Dispatcher",
    activeClassName: "bg-[#E83F5D] text-white",
  },
  {
    label: "Investigators",
    value: "Incident Investigator",
    activeClassName: "bg-amber-700 text-white",
  },
];

export default function StaffPage() {
  const showComingSoon = useComingSoon();
  const [staff, setStaff] = useState<StaffMember[]>(MOCK_STAFF);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<StaffFilterOption>("all");
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Stats calculation
  const stats = useMemo(() => {
    return {
      total: staff.length,
      superAdmins: staff.filter((s) => s.role === "Admin").length,
      dispatchers: staff.filter((s) => s.role === "Emergency Dispatcher")
        .length,
      investigators: staff.filter((s) => s.role === "Incident Investigator")
        .length,
      active: staff.filter((s) => s.status === "active").length,
    };
  }, [staff]);

  // Filtered List
  const filteredStaff = useMemo(() => {
    return staff.filter((item) => {
      if (roleFilter !== "all" && item.role !== roleFilter) {
        return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase().trim();
        return (
          item.name.toLowerCase().includes(q) ||
          item.email.toLowerCase().includes(q) ||
          item.department.toLowerCase().includes(q) ||
          item.assignedJurisdiction.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [staff, roleFilter, search]);

  const handleRoleChange = (id: string, newRole: StaffRole) => {
    setStaff((prev) =>
      prev.map((s) => (s.id === id ? { ...s, role: newRole } : s)),
    );
    if (selectedStaff && selectedStaff.id === id) {
      setSelectedStaff((prev) => (prev ? { ...prev, role: newRole } : null));
    }
  };

  const handleToggleSuspend = (id: string) => {
    setStaff((prev) =>
      prev.map((s) => {
        if (s.id === id) {
          const nextStatus: StaffStatus =
            s.status === "suspended" ? "active" : "suspended";
          return { ...s, status: nextStatus };
        }
        return s;
      }),
    );
    if (selectedStaff && selectedStaff.id === id) {
      setSelectedStaff((prev) =>
        prev
          ? {
              ...prev,
              status: prev.status === "suspended" ? "active" : "suspended",
            }
          : null,
      );
    }
  };

  const handleInviteSubmit = (newMember: Partial<StaffMember>) => {
    setIsSubmitting(true);
    setTimeout(() => {
      const created: StaffMember = {
        id: `stf-00${staff.length + 1}`,
        name: newMember.name || "Officer",
        email: newMember.email || "",
        phone: newMember.phone || "",
        role: newMember.role || "Incident Investigator",
        status: "invited",
        department: newMember.department || "Operations",
        assignedJurisdiction: newMember.assignedJurisdiction || "Central",
        lastLogin: "Pending Invitation",
        invitedAt: "Just now",
        twoFactorEnabled: false,
      };
      setStaff((prev) => [created, ...prev]);
      setIsSubmitting(false);
      setIsInviteModalOpen(false);
      showComingSoon(`Staff invitations to ${created.email} are coming soon.`);
    }, 500);
  };

  return (
    <div className="max-w-[1500px] mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#142B45] font-sans tracking-tight">
            Staff &amp; Administrative Roles
          </h1>
          <p className="text-sm text-[#64748B] mt-0.5">
            Authorize dispatch officers, assign incident investigation zones,
            and govern security clearance.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <AppButton
            variant="secondary"
            size="sm"
            leftIcon={<Download className="w-4 h-4" />}
            onClick={() =>
              showComingSoon("Staff roster export is coming soon.")
            }
          >
            Export Roster
          </AppButton>
          <AppButton
            variant="primary"
            size="sm"
            leftIcon={<UserPlus className="w-4 h-4" />}
            onClick={() => setIsInviteModalOpen(true)}
            className="!shadow-none rounded-full"
          >
            Invite Staff Officer
          </AppButton>
        </div>
      </div>

      {/* KPI Performance Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <ReportStatusCard
          title="Total Staff"
          value={stats.total}
          label="Total"
          icon={<UserCog className="w-6 h-6" />}
          color="#51439A"
        />
        <ReportStatusCard
          title="Emergency Dispatchers"
          value={stats.dispatchers}
          label="SOS"
          icon={<Radio className="w-6 h-6" />}
          color="#E83F5D"
        />
        <ReportStatusCard
          title="Investigators"
          value={stats.investigators}
          label="Zone"
          icon={<SearchAlert className="w-6 h-6" />}
          color="#F0783C"
        />
        <ReportStatusCard
          title="Super Admins"
          value={stats.superAdmins}
          label="Tier 0"
          icon={<UserStar className="w-6 h-6" />}
          color="#16A34A"
        />
      </div>

      {/* Filter and Search Bar */}
      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        filter={roleFilter}
        onFilterChange={setRoleFilter}
        options={STAFF_FILTER_OPTIONS}
        placeholder="Search by name, email, department, or ward…"
      />

      {/* Staff Table */}
      <div className="w-full">
        <StaffTable
          staff={filteredStaff}
          selectedId={selectedStaff?.id}
          onSelect={(s) => setSelectedStaff(s)}
        />
      </div>

      {/* Slide-over Staff Profile Drawer */}
      <StaffDetails
        member={selectedStaff}
        isOpen={Boolean(selectedStaff)}
        onClose={() => setSelectedStaff(null)}
        onRoleChange={handleRoleChange}
        onToggleSuspend={handleToggleSuspend}
      />

      {/* Slide-over Invite Staff Drawer */}
      <SlideOver
        open={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        title="Invite New Staff Officer"
        width="md"
      >
        <StaffForm onInvite={handleInviteSubmit} isLoading={isSubmitting} />
      </SlideOver>
    </div>
  );
}
