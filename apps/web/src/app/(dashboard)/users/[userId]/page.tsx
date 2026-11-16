"use client";

import { AppButton } from "@/components/common/AppButton";
import { UserStatusBadge } from "@/components/users/UserStatusBadge";
import { MOCK_USERS, UserItem, UserStatus } from "@/types/user";
import {
  ArrowLeft,
  Ban,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { use, useState } from "react";

interface PageProps {
  params: Promise<{ userId: string }>;
}

export default function UserDetailPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const userId = resolvedParams.userId;

  const found = MOCK_USERS.find((u) => u.id === userId) || MOCK_USERS[0];
  const [user, setUser] = useState<UserItem>(found);
  const [updating, setUpdating] = useState(false);

  const handleToggleSuspend = () => {
    setUpdating(true);
    const targetStatus: UserStatus =
      user.status === "suspended" ? "active" : "suspended";
    setTimeout(() => {
      setUser((prev) => ({ ...prev, status: targetStatus }));
      setUpdating(false);
    }, 400);
  };

  return (
    <div className="max-w-[1200px] mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <Link
          href="/users"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#64748B] hover:text-[#51439A] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Users Management</span>
        </Link>
        <span className="text-xs text-[#94A3B8] font-mono">
          Citizen Profile Dossier: {user.id}
        </span>
      </div>

      {/* Main Profile Header Card */}
      <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#51439A]/10 text-[#51439A] flex items-center justify-center font-bold text-2xl overflow-hidden shrink-0">
              {user.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                user.name.charAt(0)
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-[#142B45] font-sans">
                  {user.name}
                </h1>
                {user.isVerified && (
                  <ShieldCheck
                    className="w-5 h-5 text-blue-600"
                    aria-label="Verified account"
                    role="img"
                  />
                )}
              </div>
              <p className="text-xs text-[#64748B] mt-1">{user.location}</p>
              <div className="flex items-center gap-2 mt-2">
                <UserStatusBadge status={user.status} />
                <UserStatusBadge role={user.role} />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {user.status === "suspended" ? (
              <AppButton
                variant="primary"
                size="md"
                isLoading={updating}
                leftIcon={<RotateCcw className="w-4 h-4" />}
                onClick={handleToggleSuspend}
              >
                Reactivate Account
              </AppButton>
            ) : (
              <AppButton
                variant="danger"
                size="md"
                isLoading={updating}
                leftIcon={<Ban className="w-4 h-4" />}
                onClick={handleToggleSuspend}
              >
                Suspend Citizen
              </AppButton>
            )}
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-[#F1F5F9]">
          <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E2E8F0]">
            <p className="text-xs text-[#64748B]">Reports Submitted</p>
            <p className="text-xl font-bold text-[#142B45] mt-0.5">
              {user.reportsSubmitted}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E2E8F0]">
            <p className="text-xs text-[#64748B]">SafeBand SOS Activations</p>
            <p
              className={`text-xl font-bold mt-0.5 ${
                user.sosActivations > 0 ? "text-[#E83F5D]" : "text-[#142B45]"
              }`}
            >
              {user.sosActivations}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E2E8F0]">
            <p className="text-xs text-[#64748B]">Emergency Contacts</p>
            <p className="text-xl font-bold text-[#51439A] mt-0.5">
              {user.emergencyContactsCount}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E2E8F0]">
            <p className="text-xs text-[#64748B]">Member Since</p>
            <p className="text-sm font-bold text-[#142B45] mt-1">
              {user.joinedDate}
            </p>
          </div>
        </div>
      </div>

      {/* Contact & SafeBand Details Card */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 space-y-4">
          <h2 className="text-sm font-bold text-[#142B45] uppercase tracking-wider">
            Communication & Address
          </h2>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between py-1.5 border-b border-[#F1F5F9]">
              <span className="text-[#64748B] flex items-center gap-2">
                <Phone className="w-4 h-4" /> Phone Number
              </span>
              <span className="font-semibold text-[#142B45]">{user.phone}</span>
            </div>

            <div className="flex items-center justify-between py-1.5 border-b border-[#F1F5F9]">
              <span className="text-[#64748B] flex items-center gap-2">
                <Mail className="w-4 h-4" /> Email
              </span>
              <span className="font-semibold text-[#142B45]">{user.email}</span>
            </div>

            <div className="flex items-center justify-between py-1.5 border-b border-[#F1F5F9]">
              <span className="text-[#64748B] flex items-center gap-2">
                <MapPin className="w-4 h-4" /> Residential Ward
              </span>
              <span className="font-semibold text-[#142B45]">
                {user.location}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 space-y-4">
          <h2 className="text-sm font-bold text-[#142B45] uppercase tracking-wider">
            SafeBand IoT Pairing
          </h2>

          {user.hasSafeBand ? (
            <div className="p-4 rounded-xl bg-[#51439A]/5 border border-[#51439A]/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#142B45]">
                  Paired SafeBand Unit
                </span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                  Online
                </span>
              </div>
              <p className="text-xs font-mono font-bold text-[#51439A]">
                Hardware ID: {user.safeBandId}
              </p>
              <p className="text-[11px] text-[#64748B]">
                Wearer telemetry actively streams to SION Emergency Operations.
              </p>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-[#F7F9FC] text-center text-xs text-[#64748B]">
              No active SafeBand paired to this citizen profile.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
