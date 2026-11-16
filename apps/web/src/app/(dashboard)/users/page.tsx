"use client";

import { AppButton } from "@/components/common/AppButton";
import { useComingSoon } from "@/components/common/Modal";
import {
  SearchFilterBar,
  type SearchFilterOption,
} from "@/components/common/SearchFilterBar";
import { ReportStatusCard } from "@/components/reports/ReportStatusCard";
import { UserDetails } from "@/components/users/UserDetails";
import { UsersTable } from "@/components/users/UsersTable";
import { MOCK_USERS, UserItem, UserStatus } from "@/types/user";
import { Ban, Download, UserCheck, Users, Watch } from "lucide-react";
import { useMemo, useState } from "react";

type UserFilterOption = "all" | UserStatus;

const USER_FILTER_OPTIONS: readonly SearchFilterOption<UserFilterOption>[] = [
  { label: "All Accounts", value: "all" },
  {
    label: "Active",
    value: "active",
    activeClassName: "bg-emerald-600 text-white",
  },
  {
    label: "Suspended",
    value: "suspended",
    activeClassName: "bg-[#E83F5D] text-white",
  },
  {
    label: "Pending Verification",
    value: "pending_verification",
    activeClassName: "bg-amber-600 text-white",
  },
];

export default function UsersPage() {
  const showComingSoon = useComingSoon();
  const [users, setUsers] = useState<UserItem[]>(MOCK_USERS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<UserFilterOption>("all");
  const [selectedUser, setSelectedUser] = useState<UserItem | null>(null);

  // Stats calculation
  const stats = useMemo(() => {
    return {
      total: users.length,
      active: users.filter((u) => u.status === "active").length,
      safeBandUsers: users.filter((u) => u.hasSafeBand).length,
      suspended: users.filter((u) => u.status === "suspended").length,
      pending: users.filter((u) => u.status === "pending_verification").length,
    };
  }, [users]);

  // Filtered List
  const filteredUsers = useMemo(() => {
    return users.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) {
        return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase().trim();
        return (
          item.name.toLowerCase().includes(q) ||
          item.email.toLowerCase().includes(q) ||
          item.phone.toLowerCase().includes(q) ||
          item.location.toLowerCase().includes(q) ||
          (item.safeBandId && item.safeBandId.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [users, statusFilter, search]);

  const handleStatusChange = (id: string, newStatus: UserStatus) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: newStatus } : u)),
    );
    if (selectedUser && selectedUser.id === id) {
      setSelectedUser((prev) => (prev ? { ...prev, status: newStatus } : null));
    }
  };

  return (
    <div className="max-w-[1500px] mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#142B45] font-sans tracking-tight">
            Users &amp; Citizens Management
          </h1>
          <p className="text-sm text-[#64748B] mt-0.5">
            Oversee registered SION citizen profiles, verify identities, monitor
            SafeBand pairs, or manage account restrictions.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <AppButton
            variant="secondary"
            size="sm"
            leftIcon={<Download className="w-4 h-4" />}
            onClick={() =>
              showComingSoon("Citizen roster export is coming soon.")
            }
          >
            Export Roster
          </AppButton>
        </div>
      </div>

      {/* KPI Performance Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <ReportStatusCard
          title="Total Citizens"
          value={stats.total}
          label="Roster"
          icon={<Users className="w-6 h-6" />}
          color="#51439A"
        />
        <ReportStatusCard
          title="Active Accounts"
          value={stats.active}
          label="OK"
          icon={<UserCheck className="w-6 h-6" />}
          color="#16A34A"
        />
        <ReportStatusCard
          title="SafeBand Connected"
          value={stats.safeBandUsers}
          label="Paired"
          icon={<Watch className="w-6 h-6" />}
          color="#51439A"
        />
        <ReportStatusCard
          title="Suspended / Flagged"
          value={stats.suspended}
          label="Flag"
          icon={<Ban className="w-6 h-6" />}
          color="#E83F5D"
        />
      </div>

      {/* Filter and Search Bar */}
      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        filter={statusFilter}
        onFilterChange={setStatusFilter}
        options={USER_FILTER_OPTIONS}
        placeholder="Search by name, email, phone, SafeBand ID…"
      />

      {/* Users Table */}
      <div className="w-full">
        <UsersTable
          users={filteredUsers}
          selectedId={selectedUser?.id}
          onSelect={(u) => setSelectedUser(u)}
        />
      </div>

      {/* Slide-over User Profile Drawer */}
      <UserDetails
        user={selectedUser}
        isOpen={Boolean(selectedUser)}
        onClose={() => setSelectedUser(null)}
        onStatusChange={handleStatusChange}
      />
    </div>
  );
}
