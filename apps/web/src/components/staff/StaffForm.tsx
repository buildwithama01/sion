"use client";

import { AppButton } from "@/components/common/AppButton";
import { CustomDropdown } from "@/components/common/CustomDropdown";
import { TextInput } from "@/components/forms/TextInput";
import { STAFF_ROLES, StaffMember, StaffRole } from "@/types/admin";
import { UserPlus } from "lucide-react";
import React, { useState } from "react";

export interface StaffFormProps {
  onInvite: (member: Partial<StaffMember>) => void;
  isLoading?: boolean;
}

export function StaffForm({ onInvite, isLoading = false }: StaffFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<StaffRole>("Incident Investigator");
  const [department, setDepartment] = useState("Citizen Reports Oversight");
  const [jurisdiction, setJurisdiction] = useState(
    "All Districts (Central Command)",
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onInvite({
      name,
      email,
      phone,
      role,
      department,
      assignedJurisdiction: jurisdiction,
      status: "invited",
      invitedAt: "Just now",
      lastLogin: "Pending First Sign-in",
      twoFactorEnabled: false,
    });
  };

  return (
    <div className="flex-1 p-6 space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <TextInput
          label="Full Staff Member Name"
          placeholder="e.g. Officer Ibrahim Danladi"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextInput
            label="Official Email Address"
            type="email"
            placeholder="i.danladi@sion.app"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <TextInput
            label="Phone Number"
            placeholder="+234 800 000 0000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#142B45] uppercase tracking-wider mb-2">
            Administrative Role Assignment
          </label>
          <div className="space-y-2">
            {STAFF_ROLES.map((r) => (
              <label
                key={r.role}
                className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                  role === r.role
                    ? "border-[#51439A] bg-[#51439A]/5 ring-2 ring-[#51439A]/20"
                    : "border-[#E2E8F0] hover:bg-[#F7F9FC]"
                }`}
              >
                <input
                  type="radio"
                  name="staffRole"
                  value={r.role}
                  checked={role === r.role}
                  onChange={() => setRole(r.role)}
                  className="mt-1 text-[#51439A] focus:ring-[#51439A] accent-[#51439A]"
                />
                <div>
                  <p className="text-xs font-bold text-[#142B45]">{r.role}</p>
                  <p className="text-[11px] text-[#64748B] mt-0.5 leading-snug">
                    {r.desc}
                  </p>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#142B45] uppercase tracking-wider mb-2">
              Command Department
            </label>
            <CustomDropdown
              value={department}
              onChange={setDepartment}
              options={[
                {
                  label: "Executive Security Directorate",
                  value: "Executive Security Directorate",
                },
                {
                  label: "Rapid Triage & SafeBand Ops",
                  value: "Rapid Triage & SafeBand Ops",
                },
                {
                  label: "Citizen Reports Oversight",
                  value: "Citizen Reports Oversight",
                },
                {
                  label: "Data Governance & Insights",
                  value: "Data Governance & Insights",
                },
              ]}
              className="w-full"
              buttonClassName="w-full"
            />
          </div>

          <TextInput
            label="Operational Jurisdiction Zone"
            placeholder="e.g. Lekki & Island Sector"
            value={jurisdiction}
            onChange={(e) => setJurisdiction(e.target.value)}
          />
        </div>

        <div className="pt-2">
          <AppButton
            type="submit"
            variant="primary"
            size="lg"
            isLoading={isLoading}
            leftIcon={<UserPlus className="w-4 h-4" />}
            className="w-full !shadow rounded-full"
          >
            Send Staff Invitation
          </AppButton>
        </div>
      </form>
    </div>
  );
}

export default StaffForm;
