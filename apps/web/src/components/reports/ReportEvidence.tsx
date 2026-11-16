import React from "react";
import { Image as ImageIcon, Video, ExternalLink } from "lucide-react";
import type { EvidenceItem } from "@/types/report";

export interface ReportEvidenceProps {
  evidenceItems?: EvidenceItem[];
}

export function ReportEvidence({ evidenceItems = [] }: ReportEvidenceProps) {
  if (evidenceItems.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5">
        <h3 className="text-sm font-bold text-[#142B45] mb-2">Evidence & Media</h3>
        <p className="text-xs text-[#64748B]">No media attachments submitted for this report.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold text-[#142B45]">
          Evidence & Media ({evidenceItems.length})
        </h3>
        <span className="text-xs text-[#64748B]">High-resolution captures</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {evidenceItems.map((item) => (
          <div
            key={item.id}
            className="group relative rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-3 flex flex-col justify-between hover:border-[#51439A]/40 transition-colors"
          >
            <div className="flex items-center gap-2.5 mb-2">
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                  item.type === "video" ? "bg-[#E83F5D]/10" : "bg-[#51439A]/10"
                }`}
              >
                {item.type === "video" ? (
                  <Video className="w-4 h-4 text-[#E83F5D]" />
                ) : (
                  <ImageIcon className="w-4 h-4 text-[#51439A]" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-[#142B45] truncate">
                  {item.title || (item.type === "video" ? "Attached Video" : "Attached Image")}
                </p>
                <p className="text-[10px] text-[#64748B] uppercase">
                  {item.type} {item.duration ? `• ${item.duration}` : ""}
                </p>
              </div>
            </div>

            <div className="mt-2 pt-2 border-t border-[#E2E8F0] flex items-center justify-between text-[11px] text-[#51439A] font-medium">
              <span>View full capture</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ReportEvidence;
