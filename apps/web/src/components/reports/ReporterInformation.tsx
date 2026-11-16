import React from "react";
import { User, Mail, ShieldAlert, Phone } from "lucide-react";
import type { ReportData } from "@/types/report";

export interface ReporterInformationProps {
  report: ReportData;
}

export function ReporterInformation({ report }: ReporterInformationProps) {
  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5">
      <h3 className="text-sm font-bold text-[#142B45] mb-3">
        Citizen Information
      </h3>

      {report.isAnonymous ? (
        <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
          <div className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center text-slate-500">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-[#142B45]">Anonymous Submission</p>
            <p className="text-[11px] text-[#64748B]">
              The citizen requested identity masking for privacy and safety.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#51439A]/10 flex items-center justify-center text-[#51439A] font-bold text-sm">
              {report.reporterName ? report.reporterName.charAt(0) : "U"}
            </div>
            <div>
              <p className="text-xs font-bold text-[#142B45]">
                {report.reporterName || "Registered SION User"}
              </p>
              <p className="text-[11px] text-[#64748B]">
                Verified Account Holder
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-[#F1F5F9]">
            {report.reporterEmail && (
              <div className="flex items-center gap-2 text-xs text-[#64748B]">
                <Mail className="w-3.5 h-3.5 text-[#51439A]" />
                <span className="truncate">{report.reporterEmail}</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <Phone className="w-3.5 h-3.5 text-[#E83F5D]" />
              <span>Emergency contact on file</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ReporterInformation;
