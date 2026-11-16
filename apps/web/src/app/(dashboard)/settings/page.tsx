"use client";

import AppButton from "@/components/common/AppButton";
import { CustomDropdown } from "@/components/common/CustomDropdown";
import { BellRing, Check, Radio, Save, Server, UserCog } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function SettingsPage() {
  const [sosHeartbeat, setSosHeartbeat] = useState("30");
  const [autoEscalateMins, setAutoEscalateMins] = useState("5");
  const [smsGateway, setSmsGateway] = useState(true);
  const [pushGateway, setPushGateway] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#F7F9FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl font-bold text-[#142B45]">
                Platform Settings &amp; Configuration
              </h1>
            </div>
            <p className="text-sm text-[#64748B]">
              Global operational rules, emergency dispatch escalation
              parameters, and integration gateways.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link href="/profile">
              <AppButton
                variant="outline"
                size="sm"
                leftIcon={<UserCog className="w-4 h-4 text-[#51439A]" />}
              >
                Admin Profile
              </AppButton>
            </Link>
          </div>
        </div>

        {/* Global Operational Parameters */}
        <div className="rounded-3xl bg-white p-6 space-y-6">
          <div className="flex items-center justify-between pb-5 border-b border-[#E2E8F0]">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-rose-100 flex items-center justify-center text-[#E83F5D] shrink-0">
                <Radio className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#142B45]">
                  SafeBand Telemetry &amp; SOS Escalation
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Configure real-time GPS beacon polling intervals and response
                  dispatch escalation times.
                </p>
              </div>
            </div>

            {saved && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                Settings saved
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-[#142B45] uppercase tracking-wider mb-2">
                Active SOS GPS Heartbeat Interval
              </label>
              <CustomDropdown
                value={sosHeartbeat}
                onChange={setSosHeartbeat}
                options={[
                  {
                    label: "10 seconds (High-frequency rescue tracking)",
                    value: "10",
                  },
                  { label: "30 seconds (Standard default)", value: "30" },
                  { label: "60 seconds (Battery saving mode)", value: "60" },
                ]}
                className="w-full"
                buttonClassName="w-full"
              />
              <p className="text-[11px] text-[#64748B] mt-1.5">
                Frequency at which active SafeBands transmit live coordinates
                once an SOS is initiated.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#142B45] uppercase tracking-wider mb-2">
                Unacknowledged SOS Auto-Escalation
              </label>
              <CustomDropdown
                value={autoEscalateMins}
                onChange={setAutoEscalateMins}
                options={[
                  { label: "3 minutes", value: "3" },
                  { label: "5 minutes (Standard protocol)", value: "5" },
                  { label: "10 minutes", value: "10" },
                ]}
                className="w-full"
                buttonClassName="w-full"
              />
              <p className="text-[11px] text-[#64748B] mt-1.5">
                Automatically triggers secondary police dispatch if no local
                dispatcher claims the beacon.
              </p>
            </div>
          </div>
        </div>

        {/* Broadcast & Gateway Integrations */}
        <div className="rounded-3xl bg-white  p-6 space-y-6">
          <div className="flex items-center gap-3.5 pb-5 border-b border-[#E2E8F0]">
            <div className="w-11 h-11 rounded-2xl bg-violet-100 flex items-center justify-center text-[#51439A] shrink-0">
              <BellRing className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#142B45]">
                Emergency Broadcast Delivery Gateways
              </h3>
              <p className="text-xs text-[#64748B] mt-0.5">
                Control active dispatch pipelines for mass citizen warnings and
                SMS fallbacks.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-[#F7F9FC]">
              <div>
                <p className="text-xs font-bold text-[#142B45]">
                  Telecom SMS Broadcast Gateway (Telco API)
                </p>
                <p className="text-[11px] text-[#64748B]">
                  Send emergency SMS text broadcasts to non-smartphones in
                  affected danger zones.
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={smsGateway}
                  onChange={(e) => setSmsGateway(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#51439A]" />
              </label>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-[#F7F9FC]">
              <div>
                <p className="text-xs font-bold text-[#142B45]">
                  Mobile Push Notification Gateway (FCM / APNs)
                </p>
                <p className="text-[11px] text-[#64748B]">
                  High-priority push delivery to citizen mobile devices across
                  targeted polygons.
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={pushGateway}
                  onChange={(e) => setPushGateway(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#51439A]" />
              </label>
            </div>
          </div>
        </div>

        {/* System & Maintenance */}
        <div className="rounded-3xl bg-white p-6 space-y-6">
          <div className="flex items-center gap-3.5 pb-5 border-b border-[#E2E8F0]">
            <div className="w-11 h-11 rounded-2xl bg-amber-100 flex items-center justify-center text-[#F0783C] shrink-0">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#142B45]">
                Platform Health &amp; Maintenance Mode
              </h3>
              <p className="text-xs text-[#64748B] mt-0.5">
                Manage backend maintenance windows and server sync status.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 rounded-2xl bg-[#F7F9FC]">
            <div>
              <p className="text-xs font-bold text-[#142B45]">
                Platform Maintenance Window
              </p>
              <p className="text-[11px] text-[#64748B]">
                Temporarily pause citizen mobile app submissions while server
                migration or updates run.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={maintenanceMode}
                onChange={(e) => setMaintenanceMode(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#E83F5D]" />
            </label>
          </div>

          <div className="flex justify-end pt-2">
            <AppButton
              variant="primary"
              leftIcon={<Save className="w-4 h-4" />}
              onClick={handleSave}
              className="!shadow-none rounded-full"
            >
              Save Configuration
            </AppButton>
          </div>
        </div>
      </div>
    </div>
  );
}
