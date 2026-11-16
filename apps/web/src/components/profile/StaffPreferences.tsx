"use client";

import AppButton from "@/components/common/AppButton";
import { CustomDropdown } from "@/components/common/CustomDropdown";
import { AdminProfile } from "@/types/profile";
import { Bell, Check, Clock, Mail, Volume2 } from "lucide-react";
import { useState } from "react";

interface StaffPreferencesProps {
  profile: AdminProfile;
}

export function StaffPreferences({ profile }: StaffPreferencesProps) {
  const [soundAlerts, setSoundAlerts] = useState(
    profile.preferences.soundAlerts,
  );
  const [desktopNotifications, setDesktopNotifications] = useState(
    profile.preferences.desktopNotifications,
  );
  const [emailSummaries, setEmailSummaries] = useState(
    profile.preferences.emailSummaries,
  );
  const [autoLock, setAutoLock] = useState(profile.preferences.autoLockMinutes);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Operational Dispatch Preferences */}
      <div className="rounded-3xl bg-white p-6">
        <div className="flex items-center justify-between pb-5 border-b border-[#E2E8F0] mb-5">
          <div className="flex items-start gap-3.5">
            <div>
              <h3 className="text-base font-bold text-[#142B45]">
                Operational Dispatch &amp; Alert Preferences
              </h3>
              <p className="text-xs text-[#64748B] mt-0.5">
                Customize sensory notifications when monitoring live SOS
                distress beacons and safety alerts.
              </p>
            </div>
          </div>

          {saved && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              Preferences saved
            </span>
          )}
        </div>

        <div className="space-y-4">
          {/* Sound alerts */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F7F9FC]">
            <div className="flex items-center gap-3">
              <Volume2 className="w-5 h-5 text-[#51439A]" />
              <div>
                <p className="text-xs font-bold text-[#142B45]">
                  High-Priority SOS Audio Chime
                </p>
                <p className="text-[11px] text-[#64748B]">
                  Play an audible alarm tone when a SafeBand triggers an active
                  distress beacon.
                </p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={soundAlerts}
                onChange={(e) => setSoundAlerts(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#51439A]" />
            </label>
          </div>

          {/* Desktop Push */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F7F9FC]">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-[#E83F5D]" />
              <div>
                <p className="text-xs font-bold text-[#142B45]">
                  Desktop Push Notifications
                </p>
                <p className="text-[11px] text-[#64748B]">
                  Receive immediate browser push banners for Level-3 &amp;
                  Level-4 emergency events.
                </p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={desktopNotifications}
                onChange={(e) => setDesktopNotifications(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#51439A]" />
            </label>
          </div>

          {/* Email Digest */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F7F9FC]">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-xs font-bold text-[#142B45]">
                  Daily Incident &amp; Audit Digest
                </p>
                <p className="text-[11px] text-[#64748B]">
                  Send a daily summary of resolved reports and admin action logs
                  to your official email.
                </p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={emailSummaries}
                onChange={(e) => setEmailSummaries(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#51439A]" />
            </label>
          </div>

          {/* Idle Timeout */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-2xl bg-[#F7F9FC] gap-3">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#F0783C]" />
              <div>
                <p className="text-xs font-bold text-[#142B45]">
                  Console Inactivity Auto-Lock
                </p>
                <p className="text-[11px] text-[#64748B]">
                  Automatically lock the dashboard session if no user input is
                  detected.
                </p>
              </div>
            </div>
            <CustomDropdown
              value={autoLock}
              onChange={setAutoLock}
              options={[
                { label: "5 minutes", value: 5 },
                { label: "15 minutes (Standard)", value: 15 },
                { label: "30 minutes", value: 30 },
                { label: "60 minutes", value: 60 },
              ]}
              buttonClassName="min-w-44"
            />
          </div>
        </div>

        <div className="flex justify-end pt-5">
          <AppButton variant="primary" size="sm" onClick={handleSave}>
            Save Preferences
          </AppButton>
        </div>
      </div>
    </div>
  );
}
