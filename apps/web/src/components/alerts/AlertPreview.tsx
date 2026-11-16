import React from "react";
import {
  MapPin,
  Clock,
  ShieldAlert,
  Users,
  Radio,
  Share2,
  CheckCircle2,
  AlertTriangle,
  PhoneCall,
} from "lucide-react";
import { AlertStatusBadge } from "@/components/alerts/AlertStatusBadge";
import type { AlertData } from "@/types/alert";

export interface AlertPreviewProps {
  alert: Partial<AlertData>;
  className?: string;
}

export function AlertPreview({ alert, className = "" }: AlertPreviewProps) {
  const isCritical = alert.severity === "critical";
  const isWarning = alert.severity === "warning";

  const bannerColor = isCritical
    ? "bg-[#E83F5D]"
    : isWarning
    ? "bg-[#F0783C]"
    : "bg-[#51439A]";

  return (
    <div
      className={`rounded-3xl border border-[#E2E8F0] bg-white overflow-hidden max-w-sm mx-auto ${className}`}
    >
      {/* Mobile Device Mockup Top Bar */}
      <div className="bg-slate-900 px-5 py-2.5 flex items-center justify-between text-white text-[11px] font-urbanist">
        <span>SION Mobile Broadcast</span>
        <span className="flex items-center gap-1 text-emerald-400">
          <Radio className="w-3 h-3 animate-pulse" />
          Live Push
        </span>
      </div>

      {/* Alert Header Banner */}
      <div className={`${bannerColor} text-white p-5 space-y-2`}>
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase font-bold tracking-widest bg-white/20 px-2.5 py-0.5 rounded-full">
            {alert.severity ? alert.severity.toUpperCase() : "ADVISORY"}
          </span>
          <span className="text-[11px] text-white/80 font-medium">
            {alert.timeAgo || "Just now"}
          </span>
        </div>

        <h3 className="text-base font-bold leading-snug">
          {alert.title || "Emergency Alert Title"}
        </h3>

        <div className="flex items-center gap-1.5 text-xs text-white/90">
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{alert.location || "Location undefined"}</span>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-5 space-y-4 text-xs text-[#142B45]">
        <div>
          <p className="font-bold text-[10px] uppercase tracking-wider text-[#94A3B8] mb-1">
            Official Advisory Notice
          </p>
          <p className="text-xs text-[#64748B] leading-relaxed">
            {alert.description ||
              "Follow instructions issued by state emergency and security command. Stay clear of designated hazard perimeters."}
          </p>
        </div>

        {alert.safetyInstructions && alert.safetyInstructions.length > 0 && (
          <div>
            <p className="font-bold text-[10px] uppercase tracking-wider text-[#94A3B8] mb-2">
              Citizen Action Guidelines
            </p>
            <ul className="space-y-1.5">
              {alert.safetyInstructions.map((instruction, idx) => (
                <li key={idx} className="flex items-start gap-2 text-[#142B45]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-[11px] leading-tight">{instruction}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="pt-3 border-t border-[#F1F5F9] flex items-center justify-between text-[11px] text-[#94A3B8]">
          <span>Source: {alert.sourceAgency || "SION Emergency Authority"}</span>
        </div>
      </div>
    </div>
  );
}

export default AlertPreview;
