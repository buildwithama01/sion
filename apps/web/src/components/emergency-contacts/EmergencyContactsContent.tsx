"use client";

import { AppButton } from "@/components/common/AppButton";
import { Pagination } from "@/components/common/Pagination";
import {
  SearchFilterBar,
  type SearchFilterOption,
} from "@/components/common/SearchFilterBar";
import { EmergencyContactDetails } from "@/components/emergency-contacts/EmergencyContactDetails";
import { ReportStatusCard } from "@/components/reports/ReportStatusCard";
import {
  CitizenEmergencyContactEntry,
  MOCK_EMERGENCY_CONTACTS,
} from "@/types/emergencyContact";
import {
  BadgeCheck,
  Download,
  Eye,
  PhoneCall,
  UserCheck,
  Watch,
} from "lucide-react";
import { useMemo, useState } from "react";

type ContactFilterOption = "all" | "primary" | "medical";

const CONTACT_FILTER_OPTIONS: readonly SearchFilterOption<ContactFilterOption>[] =
  [
    { label: "All Contacts", value: "all" },
    {
      label: "Primary Contacts",
      value: "primary",
      activeClassName: "bg-[#E83F5D] text-white",
    },
    {
      label: "Medical / Escorts",
      value: "medical",
      activeClassName: "bg-blue-600 text-white",
    },
  ];

export default function EmergencyContactsPage() {
  const [contacts, setContacts] = useState<CitizenEmergencyContactEntry[]>(
    MOCK_EMERGENCY_CONTACTS,
  );
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<ContactFilterOption>("all");
  const [selectedContact, setSelectedContact] =
    useState<CitizenEmergencyContactEntry | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Stats calculation
  const stats = useMemo(() => {
    return {
      total: contacts.length,
      primary: contacts.filter((c) => c.isPrimary).length,
      verified: contacts.filter((c) => c.verifiedStatus === "verified").length,
      withSafeBand: contacts.filter((c) => Boolean(c.citizenSafeBandId)).length,
    };
  }, [contacts]);

  // Filtering
  const filteredContacts = useMemo(() => {
    return contacts.filter((item) => {
      if (filter === "primary" && !item.isPrimary) return false;
      if (filter === "medical" && item.authorizationTier !== "Medical Only")
        return false;

      if (search.trim()) {
        const q = search.toLowerCase().trim();
        return (
          item.contactName.toLowerCase().includes(q) ||
          item.contactPhone.toLowerCase().includes(q) ||
          item.citizenName.toLowerCase().includes(q) ||
          (item.citizenSafeBandId &&
            item.citizenSafeBandId.toLowerCase().includes(q)) ||
          item.relationship.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [contacts, filter, search]);

  const totalPages = Math.ceil(filteredContacts.length / pageSize) || 1;
  const validCurrentPage = Math.min(currentPage, totalPages);
  const paginatedContacts = filteredContacts.slice(
    (validCurrentPage - 1) * pageSize,
    validCurrentPage * pageSize,
  );

  return (
    <div className="max-w-[1500px] mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#142B45] font-sans tracking-tight">
            Emergency Contacts Directory
          </h1>
          <p className="text-sm text-[#64748B] mt-0.5">
            Authorized citizen emergency points of contact, medical escorts, and
            SafeBand alert recipients.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <AppButton
            variant="secondary"
            size="sm"
            leftIcon={<Download className="w-4 h-4" />}
            onClick={() =>
              alert("Exporting emergency contacts directory log...")
            }
          >
            Export Directory
          </AppButton>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <ReportStatusCard
          title="Total Registered"
          value={stats.total}
          label="Total"
          icon={<PhoneCall className="w-6 h-6" />}
          color="#51439A"
        />
        <ReportStatusCard
          title="Primary Contacts"
          value={stats.primary}
          label="Tier 1"
          icon={<UserCheck className="w-6 h-6" />}
          color="#E83F5D"
        />
        <ReportStatusCard
          title="Opt-In Verified"
          value={stats.verified}
          label="OK"
          icon={<BadgeCheck className="w-6 h-6" />}
          color="#16A34A"
        />
        <ReportStatusCard
          title="SafeBand Connected"
          value={stats.withSafeBand}
          label="Paired"
          icon={<Watch className="w-6 h-6" />}
          color="#51439A"
        />
      </div>

      {/* Filter and Search Bar */}
      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        filter={filter}
        onFilterChange={setFilter}
        options={CONTACT_FILTER_OPTIONS}
        placeholder="Search contact, phone, citizen, or SafeBand ID…"
      />

      {/* Contacts Table */}
      <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden">
        {/* Desktop Header */}
        <div className="hidden lg:grid grid-cols-[1.6fr_1.8fr_1.2fr_1.2fr_90px] gap-4 px-5 py-3.5 bg-[#F7F9FC] border-b border-[#E2E8F0] text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]">
          <span>Emergency Contact Person</span>
          <span>Associated SION Citizen</span>
          <span>Authorization Scope</span>
          <span>Verification & Priority</span>
          <span className="text-right">Action</span>
        </div>

        {/* Rows */}
        <div className="divide-y divide-[#E2E8F0]">
          {paginatedContacts.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#64748B]">
              No emergency contacts match your search criteria.
            </div>
          ) : (
            paginatedContacts.map((contact) => (
              <div
                key={contact.id}
                onClick={() => setSelectedContact(contact)}
                className="group cursor-pointer transition-colors hover:bg-[#F8FAFC]"
              >
                {/* Mobile Contact Card */}
                <div className="lg:hidden m-3 rounded-2xl bg-[#F7F9FC] p-4 space-y-3">
                  <div className="flex min-w-0 items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex min-w-0 flex-wrap items-center gap-2">
                        <p className="truncate text-sm font-bold text-[#142B45]">
                          {contact.contactName}
                        </p>
                        {contact.isPrimary && (
                          <span className="shrink-0 rounded-full bg-rose-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#E83F5D]">
                            Primary
                          </span>
                        )}
                      </div>
                      <p className="mt-1 truncate text-xs font-urbanist text-[#64748B]">
                        {contact.contactPhone}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold font-urbanist ${
                        contact.verifiedStatus === "verified"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {contact.verifiedStatus === "verified"
                        ? "Verified"
                        : "Pending"}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-xl bg-white p-3">
                    <div className="min-w-0">
                      <p className="text-[9px] font-bold uppercase tracking-wider text-[#94A3B8]">
                        Citizen
                      </p>
                      <p className="mt-1 truncate text-xs font-semibold text-[#142B45]">
                        {contact.citizenName}
                      </p>
                    </div>
                    
                    <div className="min-w-0">
                      <p className="text-[9px] font-bold uppercase tracking-wider text-[#94A3B8]">
                        SafeBand
                      </p>
                      <p className="mt-1 truncate text-xs font-semibold text-[#142B45]">
                        {contact.citizenSafeBandId || "Not paired"}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        setSelectedContact(contact);
                      }}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-[#51439A] hover:bg-white"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View contact
                    </button>
                  </div>
                </div>

                {/* Desktop Contact Row */}
                <div className="hidden lg:grid lg:grid-cols-[1.6fr_1.8fr_1.2fr_1.2fr_90px] lg:items-center lg:gap-4 px-5 py-4">
                  {/* Contact Person */}
                  <div className="min-w-0">
                    <div className="flex min-w-0 items-center gap-2">
                      <p className="truncate text-sm font-bold text-[#142B45] group-hover:text-[#51439A] transition-colors">
                        {contact.contactName}
                      </p>
                      {contact.isPrimary && (
                        <span className="shrink-0 rounded-full bg-rose-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#E83F5D]">
                          Primary
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-xs font-urbanist text-[#64748B]">
                      {contact.contactPhone}
                    </p>
                  </div>

                  {/* Associated Citizen */}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#142B45]">
                      {contact.citizenName}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-[#64748B]">
                      {contact.relationship}
                    </p>
                  </div>

                  {/* Authorization Scope */}
                  <div className="min-w-0">
                    <span className="inline-flex max-w-full truncate rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                      {contact.authorizationTier}
                    </span>
                  </div>

                  {/* Verification Status */}
                  <div className="min-w-0">
                    <span
                      className={`inline-flex max-w-full items-center truncate rounded-full px-2.5 py-1 text-xs font-urbanist font-semibold ${
                        contact.verifiedStatus === "verified"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {contact.verifiedStatus === "verified"
                        ? "Verified"
                        : "Pending"}
                    </span>
                  </div>

                  {/* Action */}
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        setSelectedContact(contact);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-[#51439A] hover:underline"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Profile
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pagination Footer */}
        <Pagination
          currentPage={validCurrentPage}
          totalPages={totalPages}
          totalItems={filteredContacts.length}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onPageSizeChange={(newSize) => {
            setPageSize(newSize);
            setCurrentPage(1);
          }}
        />
      </div>

      {/* SlideOver Details */}
      <EmergencyContactDetails
        contact={selectedContact}
        isOpen={Boolean(selectedContact)}
        onClose={() => setSelectedContact(null)}
      />
    </div>
  );
}
