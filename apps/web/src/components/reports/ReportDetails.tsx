"use client";

import { AppButton } from "@/components/common/AppButton";
import {
  CustomDropdown,
  type CustomSelectOption,
} from "@/components/common/CustomDropdown";
import { SlideOver } from "@/components/common/SlideOver";
import { StatusBadge } from "@/components/common/StatusBadge";
import type {
  InvestigationCaseDetails,
  InvestigationLogEntry,
  ReportData,
  ReportStatus,
} from "@/types/report";
import {
  Check,
  Clock,
  Image as ImageIcon,
  MapPin,
  Video,
  X,
} from "lucide-react";
import { type FormEvent, useState } from "react";
import { createPortal } from "react-dom";

export interface ReportDetailPanelProps {
  report: ReportData | null;
  isOpen?: boolean;
  onClose: () => void;
  onStatusChange: (id: string, newStatus: ReportStatus) => void;
  onStartInvestigation: (
    id: string,
    details: InvestigationCaseDetails,
    initialUpdate: string,
  ) => void;
  onAddInvestigationLog: (id: string, message: string) => void;
}

const CASE_TYPE_OPTIONS: readonly CustomSelectOption<string>[] = [
  { value: "Public Safety", label: "Public Safety" },
  { value: "Security", label: "Security" },
  { value: "Medical Response", label: "Medical Response" },
  { value: "Infrastructure", label: "Infrastructure" },
  { value: "Environmental", label: "Environmental" },
];

const PRIORITY_OPTIONS: readonly CustomSelectOption<string>[] = [
  { value: "Critical", label: "Critical" },
  { value: "High", label: "High" },
  { value: "Medium", label: "Medium" },
  { value: "Low", label: "Low" },
];

const FIELD_TEAM_OPTIONS: readonly CustomSelectOption<string>[] = [
  { value: "Rapid Response", label: "Rapid Response" },
  { value: "Public Safety Unit 1", label: "Public Safety Unit 1" },
  { value: "Public Safety Unit 2", label: "Public Safety Unit 2" },
  { value: "Medical Response Team", label: "Medical Response Team" },
  { value: "Infrastructure Team", label: "Infrastructure Team" },
];

const STATUS_STEPS: { id: ReportStatus; label: string; desc: string }[] = [
  {
    id: "submitted",
    label: "Report Submitted",
    desc: "Received and logged into dispatch system.",
  },
  {
    id: "investigating",
    label: "Under Investigation",
    desc: "Local responders and monitors dispatched.",
  },
  {
    id: "resolved",
    label: "Incident Resolved",
    desc: "Situation stabilized and confirmed.",
  },
];

const STATUS_ORDER: ReportStatus[] = ["submitted", "investigating", "resolved"];

const NEXT_STATUS: Record<ReportStatus, ReportStatus | null> = {
  submitted: "investigating",
  investigating: "resolved",
  resolved: null,
};

const NEXT_LABEL: Record<ReportStatus, string> = {
  submitted: "Mark as Investigating",
  investigating: "Mark as Resolved",
  resolved: "Already Resolved",
};

export function ReportDetailPanel({
  report,
  isOpen = true,
  onClose,
  onStatusChange,
  onStartInvestigation,
  onAddInvestigationLog,
}: ReportDetailPanelProps) {
  const [updating, setUpdating] = useState(false);
  const [isLogEditorOpen, setIsLogEditorOpen] = useState(false);
  const [isInvestigationSetupOpen, setIsInvestigationSetupOpen] =
    useState(false);
  const [caseType, setCaseType] = useState("");
  const [priority, setPriority] = useState("");
  const [fieldTeam, setFieldTeam] = useState("");
  const [setupError, setSetupError] = useState("");
  const [logDraft, setLogDraft] = useState("");

  if (!report) return null;

  const currentIndex = STATUS_ORDER.indexOf(report.status);
  const nextStatus = NEXT_STATUS[report.status];

  const handleAdvance = () => {
    if (!nextStatus) return;
    if (report.status === "submitted") {
      setIsInvestigationSetupOpen(true);
      return;
    }
    setIsLogEditorOpen(false);
    setUpdating(true);
    setTimeout(() => {
      onStatusChange(report.id, nextStatus);
      setUpdating(false);
    }, 400);
  };

  const handleInvestigationSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!caseType || !priority || !fieldTeam) {
      setSetupError("Select a case type, priority, and field team.");
      return;
    }

    onStartInvestigation(
      report.id,
      {
        caseType,
        priority,
        fieldTeam,
        startedAt: new Date().toISOString(),
      },
      logDraft.trim(),
    );
    setIsInvestigationSetupOpen(false);
    setSetupError("");
    setCaseType("");
    setPriority("");
    setFieldTeam("");
    setLogDraft("");
  };

  const handleLogSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = logDraft.trim();
    if (!message || report.status !== "investigating") return;

    onAddInvestigationLog(report.id, message);
    setLogDraft("");
    setIsLogEditorOpen(false);
  };

  return (
    <>
      <SlideOver
        isOpen={isOpen}
        onClose={onClose}
        title={
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-[#142B45]">
              Report Preview
            </span>
            <span className="text-xs font-urbanist text-[#51439A] bg-[#51439A]/10 px-2 py-0.5 rounded-lg">
              {report.trackingId}
            </span>
          </div>
        }
        width="lg"
        side="right"
        inset
      >
        <div className="flex flex-col h-full">
          <div className="flex-1 p-6 space-y-6">
            {/* Hero Header Section */}
            <div className="flex items-start gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex-1 flex-wrap items-center gap-2 mb-1">
                  <h1 className="text-xl font-bold text-[#142B45] truncate">
                    {report.summary}
                  </h1>
                </div>

                <p className="text-xs text-[#64748B] flex items-center gap-1.5 mt-1 truncate">
                  <MapPin className="w-3.5 h-3.5 text-[#E83F5D] shrink-0" />
                  <span className="truncate">{report.location} - </span>
                  <span className="text-xs text-[#94A3B8]">
                    {report.date ?? report.timeAgo}
                  </span>
                </p>
              </div>
            </div>

            {/* 4-Column KPI Stats Strip */}
            <div className="rounded-2xl bg-white p-4 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
              <div className="pb-3 sm:pb-0 sm:px-3 first:pl-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                  TRACKING ID
                </p>
                <p className="text-base sm:text-lg font-bold text-[#142B45] font-urbanist mt-0.5 truncate">
                  {report.trackingId}
                </p>
              </div>

              <div className="py-3 sm:py-0 sm:px-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                  EVIDENCE
                </p>
                <p className="text-base sm:text-lg font-bold text-[#142B45] mt-0.5">
                  {report.evidenceCount || (report.evidenceItems?.length ?? 0)}{" "}
                  files
                </p>
              </div>

              <div className="py-3 sm:py-0 sm:px-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                  URGENCY
                </p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <p className="text-base sm:text-lg font-bold text-[#E83F5D]">
                    Priority
                  </p>
                </div>
              </div>

              <div className="pt-3 sm:pt-0 sm:px-3 last:pr-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                  STATUS
                </p>
                <div className="mt-0.5">
                  <StatusBadge variant={report.status} />
                </div>
              </div>
            </div>

            {/* Incident Details (2-Column Key-Value Grid) */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-[#142B45]">
                Incident Details
              </h3>
              <div className="rounded-2xl bg-[#F7F9FC]/60 p-4 grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6 text-xs sm:text-sm">
                <div className="flex justify-between sm:block">
                  <span className="text-[#64748B] text-xs font-medium block">
                    Report Category
                  </span>
                  <span className="text-[#142B45] font-semibold mt-0.5 block">
                    {report.category}
                  </span>
                </div>

                <div className="flex justify-between sm:block">
                  <span className="text-[#64748B] text-xs font-medium block">
                    Citizen Reporter
                  </span>
                  <span className="text-[#142B45] font-semibold mt-0.5 block">
                    {report.isAnonymous
                      ? "Anonymous Citizen"
                      : (report.reporterName ?? "Citizen User")}
                  </span>
                </div>

                <div className="flex justify-between sm:block">
                  <span className="text-[#64748B] text-xs font-medium block">
                    Incident Location
                  </span>
                  <span className="text-[#142B45] font-semibold mt-0.5 block">
                    {report.location}
                  </span>
                </div>

                <div className="flex justify-between sm:block">
                  <span className="text-[#64748B] text-xs font-medium block">
                    Submission Channel
                  </span>
                  <span className="text-[#142B45] font-semibold mt-0.5 block">
                    SION Mobile App (GPS Verified)
                  </span>
                </div>

                <div className="flex justify-between sm:block">
                  <span className="text-[#64748B] text-xs font-medium block">
                    Reporter Email
                  </span>
                  <span className="text-[#51439A] font-semibold mt-0.5 block truncate">
                    {report.isAnonymous
                      ? "Protected (Anonymous)"
                      : (report.reporterEmail ?? "user@citizen.sion")}
                  </span>
                </div>

                <div className="flex justify-between sm:block">
                  <span className="text-[#64748B] text-xs font-medium block">
                    Investigation Status
                  </span>
                  <span className="text-[#142B45] font-semibold mt-0.5 block capitalize">
                    {report.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Active Highlight Card */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#142B45]">
                  {report.status === "investigating"
                    ? "Active Investigation"
                    : "Investigation"}
                </h3>
                {report.status === "investigating" && (
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => setIsLogEditorOpen(true)}
                    className="text-xs font-semibold text-[#51439A] hover:underline"
                  >
                    Add investigation update
                  </button>
                )}
              </div>

              {report.status === "investigating" && report.investigationCase ? (
                <div className="rounded-2xl bg-white p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-urbanist text-xs font-bold text-[#51439A]">
                      {report.trackingId} — Investigation Case
                    </span>
                    <StatusBadge variant={report.status} />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-[#E2E8F0] text-xs">
                    <div>
                      <span className="text-[10px] text-[#94A3B8] uppercase block">
                        Case Type
                      </span>
                      <span className="font-semibold text-[#142B45]">
                        {report.investigationCase.caseType}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#94A3B8] uppercase block">
                        Priority
                      </span>
                      <span className="font-semibold text-[#E83F5D]">
                        {report.investigationCase.priority}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#94A3B8] uppercase block">
                        Field Team
                      </span>
                      <span className="font-semibold text-[#142B45]">
                        {report.investigationCase.fieldTeam}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#94A3B8] uppercase block">
                        Started
                      </span>
                      <span className="font-semibold text-[#142B45]">
                        {new Date(
                          report.investigationCase.startedAt,
                        ).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="rounded-xl bg-white p-4 text-sm text-[#64748B]">
                  Case type, priority, and field team will be recorded when the
                  report is moved into investigation.
                </p>
              )}
            </div>

            {/* Detailed Narrative */}
            {report.description && (
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-[#142B45]">
                  Citizen Narrative
                </h3>
                <div className="p-4 rounded-2xl bg-[#F8FAFC]">
                  <p className="text-xs sm:text-sm text-[#142B45] leading-relaxed">
                    {report.description}
                  </p>
                </div>
              </div>
            )}

            {/* Attached Evidence */}
            {report.evidenceItems && report.evidenceItems.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-[#142B45]">
                  Attached Evidence ({report.evidenceItems.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {report.evidenceItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 p-3 rounded-xl bg-[#F7F9FC]"
                    >
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                          item.type === "video"
                            ? "bg-[#E83F5D]/10 text-[#E83F5D]"
                            : "bg-[#51439A]/10 text-[#51439A]"
                        }`}
                      >
                        {item.type === "video" ? (
                          <Video className="w-4 h-4" />
                        ) : (
                          <ImageIcon className="w-4 h-4" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-[#142B45] truncate">
                          {item.title ??
                            (item.type === "video" ? "Video footage" : "Photo")}
                        </p>
                        <p className="text-[10px] text-[#64748B] uppercase">
                          {item.type}{" "}
                          {item.duration ? `• ${item.duration}` : ""}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Status Progression Timeline */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-[#142B45]">
                Activity Timeline
              </h3>
              <div className="p-4 rounded-2xl bg-white">
                <ol className="space-y-4">
                  {STATUS_STEPS.map((step, idx) => {
                    const isCompleted = idx < currentIndex;
                    const isCurrent = idx === currentIndex;
                    const isUpcoming = idx > currentIndex;

                    return (
                      <li key={step.id} className="flex items-start gap-3">
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center border-2 shrink-0 ${
                            isCompleted
                              ? "bg-green-500 border-green-500 text-white"
                              : isCurrent
                                ? "bg-[#51439A] border-[#51439A] text-white"
                                : "bg-white border-[#E2E8F0] text-transparent"
                          }`}
                        >
                          {isCompleted ? (
                            <Check className="w-3.5 h-3.5" strokeWidth={3} />
                          ) : isCurrent ? (
                            <Clock className="w-3.5 h-3.5" />
                          ) : (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E2E8F0]" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p
                            className={`text-xs font-bold ${
                              isUpcoming ? "text-[#94A3B8]" : "text-[#142B45]"
                            }`}
                          >
                            {step.label}
                          </p>
                          <p className="text-[11px] text-[#64748B] mt-0.5">
                            {step.desc}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>

          {/* Footer Action */}
          <div className="shrink-0 border-t border-[#E2E8F0] bg-[#F7F9FC] p-5">
            <AppButton
              variant={report.status === "resolved" ? "secondary" : "primary"}
              size="lg"
              isLoading={updating}
              disabled={!nextStatus}
              onClick={handleAdvance}
              className="w-full !shadow-none rounded-full"
            >
              {NEXT_LABEL[report.status]}
            </AppButton>
          </div>
        </div>
      </SlideOver>
      {((isLogEditorOpen && report.status === "investigating") ||
        (isInvestigationSetupOpen && report.status === "submitted")) &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[70] bg-transparent"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setIsLogEditorOpen(false);
                setIsInvestigationSetupOpen(false);
              }
            }}
          >
            <section
              role="dialog"
              aria-modal="true"
              aria-labelledby="investigation-update-title"
              className="fixed inset-x-4 bottom-4 flex max-h-[85dvh] flex-col overflow-hidden rounded-2xl bg-white lg:inset-x-auto lg:right-[calc(50%_+_1.5rem)] lg:top-1/2 lg:bottom-auto lg:w-96 lg:-translate-y-1/2"
              onMouseDown={(event) => event.stopPropagation()}
            >
              <header className="flex items-start justify-between gap-3 border-b border-[#E2E8F0] px-5 py-4">
                <div>
                  <h2
                    id="investigation-update-title"
                    className="text-base font-bold text-[#142B45]"
                  >
                    {isInvestigationSetupOpen
                      ? "Start Investigation"
                      : "Investigation Log"}
                  </h2>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {report.trackingId} · {report.category}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close investigation log"
                  onClick={() => setIsLogEditorOpen(false)}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#64748B] hover:bg-[#F7F9FC]"
                >
                  <X className="h-4 w-4" />
                </button>
              </header>

              <div className="dashboard-scrollbar flex-1 space-y-3 overflow-y-auto px-5 py-4">
                {isInvestigationSetupOpen ? (
                  <>
                    <CustomDropdown
                      label="Case type"
                      value={caseType}
                      onChange={setCaseType}
                      options={CASE_TYPE_OPTIONS}
                      placeholder="Select case type"
                      className="block w-full"
                      buttonClassName="w-full"
                    />
                    <CustomDropdown
                      label="Priority"
                      value={priority}
                      onChange={setPriority}
                      options={PRIORITY_OPTIONS}
                      placeholder="Select priority"
                      className="block w-full"
                      buttonClassName="w-full"
                    />
                    <CustomDropdown
                      label="Field team"
                      value={fieldTeam}
                      onChange={setFieldTeam}
                      options={FIELD_TEAM_OPTIONS}
                      placeholder="Assign a field team"
                      className="block w-full"
                      buttonClassName="w-full"
                    />
                    {setupError ? (
                      <p role="alert" className="text-xs text-[#E83F5D]">
                        {setupError}
                      </p>
                    ) : null}
                  </>
                ) : (report.investigationLog ?? []).length > 0 ? (
                  report.investigationLog?.map(
                    (entry: InvestigationLogEntry) => (
                      <article
                        key={entry.id}
                        className="rounded-xl bg-[#F7F9FC] p-3"
                      >
                        <p className="whitespace-pre-wrap text-sm leading-5 text-[#142B45]">
                          {entry.message}
                        </p>
                        <div className="mt-2 flex items-center justify-between gap-3 text-[11px] text-[#64748B]">
                          <span className="font-semibold">{entry.author}</span>
                          <time dateTime={entry.createdAt}>
                            {new Date(entry.createdAt).toLocaleString()}
                          </time>
                        </div>
                      </article>
                    ),
                  )
                ) : (
                  <p className="text-sm text-[#64748B]">
                    No investigation updates have been recorded yet.
                  </p>
                )}
              </div>

              <form
                onSubmit={
                  isInvestigationSetupOpen
                    ? handleInvestigationSubmit
                    : handleLogSubmit
                }
                className="shrink-0 space-y-3 border-t border-[#E2E8F0] p-5"
              >
                <label
                  htmlFor="investigation-update"
                  className="block text-xs font-semibold text-[#142B45]"
                >
                  {isInvestigationSetupOpen
                    ? "Initial update (optional)"
                    : "Add an update"}
                </label>
                <textarea
                  id="investigation-update"
                  value={logDraft}
                  onChange={(event) => setLogDraft(event.target.value)}
                  placeholder={
                    isInvestigationSetupOpen
                      ? "Record initial findings or next steps (optional)..."
                      : "Record actions taken, findings, or next steps..."
                  }
                  rows={4}
                  required={!isInvestigationSetupOpen}
                  className="w-full resize-y rounded-xl bg-white px-3 py-2.5 text-sm text-[#142B45] placeholder:text-[#94A3B8] focus:border-[#51439A] focus:outline-none focus:ring-2 focus:ring-[#51439A]/10"
                />
                <div className="flex justify-end gap-2">
                  <AppButton
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setIsLogEditorOpen(false);
                      setIsInvestigationSetupOpen(false);
                      setSetupError("");
                    }}
                  >
                    Cancel
                  </AppButton>
                  <AppButton
                    type="submit"
                    size="sm"
                    disabled={
                      isInvestigationSetupOpen
                        ? !caseType || !priority || !fieldTeam
                        : !logDraft.trim()
                    }
                    isLoading={updating}
                  >
                    {isInvestigationSetupOpen
                      ? "Start investigation"
                      : "Add update"}
                  </AppButton>
                </div>
              </form>
            </section>
          </div>,
          document.body,
        )}
    </>
  );
}

export default ReportDetailPanel;
