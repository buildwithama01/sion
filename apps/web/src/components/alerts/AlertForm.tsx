"use client";

import { AlertPreview } from "@/components/alerts/AlertPreview";
import { AppButton } from "@/components/common/AppButton";
import { CustomDropdown } from "@/components/common/CustomDropdown";
import { TextInput } from "@/components/forms/TextInput";
import {
  ALERT_CATEGORIES,
  AlertData,
  AlertSeverity,
  AlertStatus,
} from "@/types/alert";
import { Plus, Radio, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export interface AlertFormProps {
  initialData?: Partial<AlertData>;
  onSubmit: (data: Partial<AlertData>) => void;
  isLoading?: boolean;
  mode?: "create" | "edit";
}

export function AlertForm({
  initialData,
  onSubmit,
  isLoading = false,
  mode = "create",
}: AlertFormProps) {
  const router = useRouter();

  const [title, setTitle] = useState(initialData?.title || "");
  const [severity, setSeverity] = useState<AlertSeverity>(
    initialData?.severity || "warning",
  );
  const [category, setCategory] = useState(
    initialData?.category || ALERT_CATEGORIES[0],
  );
  const [location, setLocation] = useState(initialData?.location || "");
  const [radius, setRadius] = useState(initialData?.radius || "Within 1.5 km");
  const [sourceAgency, setSourceAgency] = useState(
    initialData?.sourceAgency || "SION Central Emergency Command",
  );
  const [description, setDescription] = useState(
    initialData?.description || "",
  );

  const [instructions, setInstructions] = useState<string[]>(
    initialData?.safetyInstructions && initialData.safetyInstructions.length > 0
      ? initialData.safetyInstructions
      : [
          "Avoid the vicinity and use designated alternate routes.",
          "Follow directions provided by on-scene first responders.",
        ],
  );

  const [channels, setChannels] = useState<string[]>(
    initialData?.broadcastChannels || ["In-App Push", "SafeBand Haptic"],
  );

  const handleAddInstruction = () => {
    setInstructions([...instructions, ""]);
  };

  const handleInstructionChange = (index: number, val: string) => {
    const updated = [...instructions];
    updated[index] = val;
    setInstructions(updated);
  };

  const handleRemoveInstruction = (index: number) => {
    setInstructions(instructions.filter((_, i) => i !== index));
  };

  const toggleChannel = (channel: string) => {
    if (channels.includes(channel)) {
      setChannels(channels.filter((c) => c !== channel));
    } else {
      setChannels([...channels, channel]);
    }
  };

  const handleSubmit = (targetStatus: AlertStatus) => {
    onSubmit({
      title,
      severity,
      category,
      location,
      radius,
      sourceAgency,
      description,
      safetyInstructions: instructions.filter((i) => i.trim().length > 0),
      broadcastChannels: channels,
      status: targetStatus,
      date: "Just now",
      timeAgo: "Live now",
    });
  };

  const livePreviewData: Partial<AlertData> = {
    title,
    severity,
    category,
    location,
    radius,
    sourceAgency,
    description,
    safetyInstructions: instructions.filter((i) => i.trim().length > 0),
    timeAgo: "Live Preview",
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
      {/* Left Column: Form Controls */}
      <div className="xl:col-span-7 2xl:col-span-8 space-y-6">
        {/* Severity Selection */}
        <div className="bg-white rounded-2xl p-5">
          <label className="block text-xs font-bold text-[#142B45] uppercase tracking-wider mb-3">
            Alert Severity Tier
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setSeverity("critical")}
              className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                severity === "critical"
                  ? "border-[#E83F5D] bg-[#E83F5D]/10 ring-2 ring-[#E83F5D]/20"
                  : "border-[#E2E8F0] hover:bg-[#F7F9FC]"
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#E83F5D] mb-1">
                <span className="w-2 h-2 rounded-full bg-[#E83F5D]" />
                Critical Threat
              </div>
              <p className="text-[11px] text-[#64748B] leading-tight">
                Immediate life danger, armed event, catastrophic hazard.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setSeverity("warning")}
              className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                severity === "warning"
                  ? "border-[#F0783C] bg-[#F0783C]/10 ring-2 ring-[#F0783C]/20"
                  : "border-[#E2E8F0] hover:bg-[#F7F9FC]"
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#F0783C] mb-1">
                <span className="w-2 h-2 rounded-full bg-[#F0783C]" />
                Urgent Warning
              </div>
              <p className="text-[11px] text-[#64748B] leading-tight">
                Significant infrastructure, localized fire, severe hazard.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setSeverity("info")}
              className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                severity === "info"
                  ? "border-[#51439A] bg-[#51439A]/10 ring-2 ring-[#51439A]/20"
                  : "border-[#E2E8F0] hover:bg-[#F7F9FC]"
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#51439A] mb-1">
                <span className="w-2 h-2 rounded-full bg-[#51439A]" />
                Public Advisory
              </div>
              <p className="text-[11px] text-[#64748B] leading-tight">
                Weather, road closures, general public guidance notice.
              </p>
            </button>
          </div>
        </div>

        {/* Basic Details */}
        <div className="bg-white rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-[#142B45]">
            Incident Identification
          </h3>

          <TextInput
            label="Alert Title / Headline"
            placeholder="e.g. Major Gas Line Disruption on Commercial Avenue"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#142B45] uppercase tracking-wider mb-2">
                Incident Category
              </label>
              <CustomDropdown
                value={category}
                onChange={setCategory}
                options={ALERT_CATEGORIES.map((cat) => ({
                  label: cat,
                  value: cat,
                }))}
                className="w-full"
                buttonClassName="w-full"
              />
            </div>

            <TextInput
              label="Issuing Authority Agency"
              placeholder="e.g. State Emergency Command"
              value={sourceAgency}
              onChange={(e) => setSourceAgency(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextInput
              label="Location / Landmark"
              placeholder="e.g. Victoria Island Commercial Corridor"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
            <TextInput
              label="Estimated Hazard Radius"
              placeholder="e.g. Within 1.2 km"
              value={radius}
              onChange={(e) => setRadius(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#142B45] uppercase tracking-wider mb-2">
              Official Description & Situation Brief
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide a clear, actionable summary of the ongoing situation..."
              className="w-full bg-[#F7F9FC] text-[#142B45] text-sm rounded-2xl p-4 focus:outline-none focus:border-[#51439A] resize-none"
            />
          </div>
        </div>

        {/* Safety Directives */}
        <div className="bg-white rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-[#142B45]">
                Citizen Safety Instructions
              </h3>
              <p className="text-xs text-[#64748B]">
                Bullet points displayed directly on citizen lock screens
              </p>
            </div>
            <button
              type="button"
              onClick={handleAddInstruction}
              className="flex items-center gap-1 text-xs font-bold text-[#51439A] hover:underline cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Step
            </button>
          </div>

          <div className="space-y-2.5">
            {instructions.map((inst, idx) => (
              <div key={idx} className="flex min-w-0 items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#F7F9FC] flex items-center justify-center text-xs font-bold text-[#64748B] shrink-0">
                  {idx + 1}
                </span>
                <input
                  type="text"
                  value={inst}
                  onChange={(e) => handleInstructionChange(idx, e.target.value)}
                  placeholder="e.g. Stay indoors and avoid perimeter windows."
                  className="w-0 min-w-0 flex-1 text-xs py-2.5 px-3 bg-[#F7F9FC] rounded-xl focus:outline-none focus:border-[#51439A]"
                />
                {instructions.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveInstruction(idx)}
                    aria-label={`Remove instruction ${idx + 1}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-rose-50 hover:text-[#E83F5D] transition-colors"
                  >
                    <Trash2 className="h-4 w-4 shrink-0" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Multi-Channel Distribution */}
        <div className="bg-white rounded-2xl p-6 space-y-3">
          <h3 className="text-sm font-bold text-[#142B45]">
            Broadcast Channels
          </h3>
          <p className="text-xs text-[#64748B]">
            Select distribution pathways for this alert broadcast
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            {[
              {
                id: "In-App Push",
                label: "In-App Push Notifications",
                desc: "All active citizen mobile apps in radius",
              },
              {
                id: "SafeBand Haptic",
                label: "SafeBand Haptic Pulse",
                desc: "Vibration & screen alert on wearers",
              },
              {
                id: "SMS Cell Broadcast",
                label: "SMS Cell Broadcast",
                desc: "Emergency telco network override",
              },
            ].map((ch) => (
              <label
                key={ch.id}
                className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F7F9FC] cursor-pointer hover:border-[#51439A]/40 transition-colors"
              >
                <input
                  type="checkbox"
                  checked={channels.includes(ch.id)}
                  onChange={() => toggleChannel(ch.id)}
                  className="mt-0.5 rounded text-[#51439A] focus:ring-[#51439A] accent-[#51439A]"
                />
                <div>
                  <p className="text-xs font-bold text-[#142B45]">{ch.label}</p>
                  <p className="text-[10px] text-[#64748B]">{ch.desc}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <AppButton
            variant="secondary"
            size="lg"
            type="button"
            disabled={isLoading}
            onClick={() => handleSubmit("draft")}
            className="!shadow-none rounded-full"
          >
            Save as Draft
          </AppButton>
          <AppButton
            variant="primary"
            size="lg"
            type="button"
            isLoading={isLoading}
            leftIcon={<Radio className="w-4 h-4" />}
            onClick={() => handleSubmit("active")}
            className="!shadow-none rounded-full"
          >
            {mode === "create"
              ? "Publish Live Alert"
              : "Save & Update Broadcast"}
          </AppButton>
        </div>
      </div>

      {/* Right Column: Live Mobile Citizen Preview */}
      <div className="xl:col-span-5 2xl:col-span-4 space-y-4">
        <div className="sticky top-20">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
              Alert Preview
            </span>
          </div>

          <AlertPreview alert={livePreviewData} />
        </div>
      </div>
    </div>
  );
}

export default AlertForm;
