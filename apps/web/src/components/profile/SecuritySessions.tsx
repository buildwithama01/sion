"use client";

import React, { useState } from "react";
import {
  Lock,
  Laptop,
  Globe,
  LogOut,
  ShieldAlert,
  Check,
  Clock,
  Eye,
  EyeOff,
} from "lucide-react";
import { AdminProfile, AdminSession } from "@/types/profile";
import { TextInput } from "@/components/forms/TextInput";
import AppButton from "@/components/common/AppButton";

interface SecuritySessionsProps {
  profile: AdminProfile;
}

export function SecuritySessions({ profile }: SecuritySessionsProps) {
  const [sessions, setSessions] = useState<AdminSession[]>(profile.activeSessions);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [revokedSuccess, setRevokedSuccess] = useState(false);

  // Simple password strength calculation
  const getStrength = (pwd: string) => {
    let score = 0;
    if (pwd.length >= 8) score++;
    if (pwd.length >= 12) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    return score;
  };

  const strength = getStrength(newPassword);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword && newPassword === confirmPassword) {
      setPasswordSuccess(true);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setTimeout(() => setPasswordSuccess(false), 3000);
    }
  };

  const handleRevokeOthers = () => {
    setSessions((prev) => prev.filter((s) => s.current));
    setRevokedSuccess(true);
    setTimeout(() => setRevokedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Password Management */}
      <div className="rounded-3xl bg-white p-6">
        <div className="flex items-center justify-between pb-5 border-b border-[#E2E8F0] mb-5">
          <div className="flex items-start gap-3.5">
            <div>
              <h3 className="text-base font-bold text-[#142B45]">
                Change Password
              </h3>
              <p className="text-xs text-[#64748B] mt-0.5">
                Ensure your administrative password is unique and contains at least 12 characters.
              </p>
            </div>
          </div>

          {passwordSuccess && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              Password updated
            </span>
          )}
        </div>

        <form onSubmit={handlePasswordSubmit} className="space-y-4 max-w-xl">
          <TextInput
            label="Current Password"
            id="current-password"
            type={showPassword ? "text" : "password"}
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
            placeholder="••••••••••••"
            rightIcon={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-[#94A3B8] hover:text-[#142B45]"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            }
          />

          <TextInput
            label="New Password"
            id="new-password"
            type={showPassword ? "text" : "password"}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
            placeholder="At least 12 characters"
            rightIcon={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-[#94A3B8] hover:text-[#142B45]"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            }
          />

          {/* Strength Meter */}
          {newPassword && (
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-[#64748B]">Password strength</span>
                <span
                  className={`font-semibold ${
                    strength >= 4
                      ? "text-emerald-600"
                      : strength >= 3
                      ? "text-amber-600"
                      : "text-[#E83F5D]"
                  }`}
                >
                  {strength >= 4 ? "Strong" : strength >= 3 ? "Moderate" : "Weak"}
                </span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden flex gap-1">
                <div
                  className={`h-full rounded-full transition-all ${
                    strength >= 1
                      ? strength >= 4
                        ? "bg-emerald-500"
                        : strength >= 3
                        ? "bg-amber-500"
                        : "bg-[#E83F5D]"
                      : "bg-transparent"
                  }`}
                  style={{ width: `${(strength / 5) * 100}%` }}
                />
              </div>
            </div>
          )}

          <TextInput
            label="Confirm New Password"
            id="confirm-password"
            type={showPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            placeholder="••••••••••••"
            rightIcon={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-[#94A3B8] hover:text-[#142B45]"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            }
          />

          <div className="pt-2">
            <AppButton
              type="submit"
              variant="primary"
              disabled={!newPassword || newPassword !== confirmPassword}
            >
              Update Password
            </AppButton>
          </div>
        </form>
      </div>

      {/* Active Device Sessions */}
      <div className="rounded-3xl bg-white p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E2E8F0] mb-5">
          <div className="flex items-start gap-3.5">
            <div>
              <h3 className="text-base font-bold text-[#142B45]">
                Active Authorized Sessions
              </h3>
              <p className="text-xs text-[#64748B] mt-0.5">
                Devices currently authenticated into this staff profile. Revoke any unrecognized access immediately.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {revokedSuccess && (
              <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> Other sessions revoked
              </span>
            )}
            {sessions.length > 1 && (
              <AppButton
                variant="outline"
                size="sm"
                leftIcon={<LogOut className="w-4 h-4 text-[#E83F5D]" />}
                onClick={handleRevokeOthers}
              >
                Sign Out Other Devices
              </AppButton>
            )}
          </div>
        </div>

        <div className="divide-y divide-[#E2E8F0]">
          {sessions.map((session) => (
            <div
              key={session.id}
              className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#F7F9FC] flex items-center justify-center text-[#51439A] shrink-0 mt-0.5">
                  <Laptop className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-[#142B45]">
                      {session.device}
                    </p>
                    {session.current && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Current Device
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#64748B] flex flex-wrap items-center gap-2 mt-0.5">
                    <span>{session.browser}</span>
                    <span className="text-[#CBD5E1]">•</span>
                    <span className="font-urbanist">{session.ip}</span>
                    <span className="text-[#CBD5E1]">•</span>
                    <span className="flex items-center gap-1">
                      <Globe className="w-3 h-3 text-[#94A3B8]" />
                      {session.location}
                    </span>
                  </p>
                </div>
              </div>

              <div className="text-right sm:self-center pl-12 sm:pl-0">
                <p className="text-xs text-[#64748B] flex items-center gap-1 justify-end">
                  <Clock className="w-3 h-3" />
                  {session.lastActive}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

