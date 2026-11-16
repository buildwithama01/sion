"use client";

import React, { useState } from "react";
import { User, Mail, Phone, Building, MapPin, Check, Save } from "lucide-react";
import { AdminProfile } from "@/types/profile";
import { TextInput } from "@/components/forms/TextInput";
import AppButton from "@/components/common/AppButton";

interface PersonalInfoFormProps {
  profile: AdminProfile;
  onSave?: (updated: Partial<AdminProfile>) => void;
}

export function PersonalInfoForm({ profile, onSave }: PersonalInfoFormProps) {
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setShowSuccess(true);
      onSave?.({ name, email, phone });
      setTimeout(() => setShowSuccess(false), 3000);
    }, 600);
  };

  return (
    <div className="rounded-3xl bg-white p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-[#142B45]">
            Account Credentials &amp; Details
          </h2>
          <p className="text-sm text-[#64748B] mt-0.5 font-urbanist">
            Update your administrative contact details and identity information.
          </p>
        </div>
        {showSuccess && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 animate-fade-in">
            <Check className="w-3.5 h-3.5 text-emerald-600" />
            Changes saved successfully
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <TextInput
            label="Full Legal Name"
            id="admin-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            leftIcon={<User className="w-4 h-4 text-[#51439A]" />}
            placeholder="e.g. Amina Bello"
            required
          />

          <TextInput
            label="Official Command Email"
            id="admin-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            leftIcon={<Mail className="w-4 h-4 text-[#51439A]" />}
            placeholder="name@sion.app"
            required
          />

          <TextInput
            label="Direct Emergency Mobile"
            id="admin-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            leftIcon={<Phone className="w-4 h-4 text-[#51439A]" />}
            placeholder="+234 800 000 0000"
            required
          />

          <div>
            <label className="block text-xs font-semibold text-[#142B45] uppercase tracking-wider mb-2">
              Staff Identifier &amp; Clearance
            </label>
            <div className="flex items-center justify-between bg-[#F7F9FC] rounded-2xl px-4 py-3.5 text-sm">
              <span className="font-urbanist text-[#51439A] font-semibold">
                {profile.id} ({profile.badgeNumber})
              </span>
              <span className="text-xs bg-violet-100 text-[#51439A] font-semibold px-2.5 py-0.5 rounded-full">
                Tier-1 Security Clearance
              </span>
            </div>
          </div>
        </div>

        {/* Read-only Administrative Assignment */}
        <div className="p-4 rounded-2xl bg-[#F8FAFC] space-y-3">
          <p className="text-xs font-semibold text-[#142B45] uppercase tracking-wider">
            Organizational Assignment (Managed by System Admin)
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <Building className="w-4 h-4 text-[#64748B] shrink-0" />
              <div>
                <p className="text-[11px] text-[#64748B]">Assigned Department</p>
                <p className="text-xs font-semibold text-[#142B45]">
                  {profile.department}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-[#64748B] shrink-0" />
              <div>
                <p className="text-[11px] text-[#64748B]">
                  Command Jurisdiction
                </p>
                <p className="text-xs font-semibold text-[#142B45]">
                  {profile.jurisdiction}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <AppButton
            type="submit"
            variant="primary"
            loading={isSaving}
            leftIcon={<Save className="w-4 h-4" />}
            className="!shadow-none rounded-full"
          >
            Save Changes
          </AppButton>
        </div>
      </form>
    </div>
  );
}

