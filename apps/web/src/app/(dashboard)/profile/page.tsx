"use client";

import React, { useState } from "react";
import {
  UserCog,
  ShieldCheck,
  KeyRound,
  Sliders,
  UserCheck,
  BadgeCheck
} from "lucide-react";
import { MOCK_ADMIN_PROFILE, AdminProfile } from "@/types/profile";
import { PersonalInfoForm } from "@/components/profile/PersonalInfoForm";
import { MfaManagement } from "@/components/profile/MfaManagement";
import { SecuritySessions } from "@/components/profile/SecuritySessions";
import { StaffPreferences } from "@/components/profile/StaffPreferences";

type ProfileTab = "details" | "mfa" | "security" | "preferences";

export default function AdminProfilePage() {
  const [profile, setProfile] = useState<AdminProfile>(MOCK_ADMIN_PROFILE);
  const [activeTab, setActiveTab] = useState<ProfileTab>("details");

  const handleUpdateProfile = (updated: Partial<AdminProfile>) => {
    setProfile((prev) => ({ ...prev, ...updated }));
  };

  const tabs: { id: ProfileTab; label: string; icon: React.ReactNode; badge?: React.ReactNode }[] = [
    {
      id: "details",
      label: "Account Details",
      icon: <UserCheck className="w-4 h-4" />,
    },
    {
      id: "mfa",
      label: "Multi-Factor Auth (MFA)",
      icon: <BadgeCheck className="w-4 h-4 text-emerald-600" />,
    },
    {
      id: "security",
      label: "Password & Sessions",
      icon: <KeyRound className="w-4 h-4" />,
    },
    {
      id: "preferences",
      label: "Preferences & Activity",
      icon: <Sliders className="w-4 h-4" />,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F9FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl font-bold text-[#142B45]">
                Admin Profile &amp; Security
              </h1>
            </div>
            <p className="text-sm text-[#64748B]">
              Manage staff credentials, enterprise Multi-Factor Authentication (MFA), and session access.
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-px overflow-x-auto no-scrollbar">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold rounded-t-2xl transition-all whitespace-nowrap border-b-2 ${
                  isActive
                    ? "text-[#51439A] border-[#51439A] bg-white shadow-xs"
                    : "text-[#64748B] border-transparent hover:text-[#142B45] hover:bg-white/50"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.badge}
              </button>
            );
          })}
        </div>

        {/* Tab Content Panels */}
        <div className="animate-fade-in">
          {activeTab === "details" && (
            <PersonalInfoForm
              profile={profile}
              onSave={handleUpdateProfile}
            />
          )}

          {activeTab === "mfa" && <MfaManagement profile={profile} />}

          {activeTab === "security" && <SecuritySessions profile={profile} />}

          {activeTab === "preferences" && (
            <StaffPreferences profile={profile} />
          )}
        </div>
      </div>
    </div>
  );
}
