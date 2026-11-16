"use client";

import { Bell, PanelLeft, Search, Settings } from "lucide-react";
import Link from "next/link";
import React from "react";

export interface DashboardHeaderProps {
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
  onOpenMobileSidebar?: () => void;
}

export function DashboardHeader({
  title,
  subtitle,
  actions,
  onOpenMobileSidebar,
}: DashboardHeaderProps) {
  return (
    <header className="sticky top-3 z-10 mx-3 mt-3 flex items-center gap-3 sm:gap-4 rounded-2xl bg-background px-4 sm:px-6 py-3">
      {/* Mobile Sidebar Toggle Button */}
      <button
        type="button"
        aria-label="Open sidebar menu"
        onClick={onOpenMobileSidebar}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#51439A] hover:bg-[#F7F9FC] lg:hidden transition-colors shadow-xs"
      >
        <PanelLeft className="h-5 w-5" />
      </button>

      {/* Search */}
      <div className="flex-1 max-w-sm relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
        <input
          type="search"
          placeholder="Search reports, users, alerts…"
          className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-[#E2E8F0] rounded-xl text-[#142B45] placeholder-[#94A3B8] focus:outline-none focus:border-[#51439A] focus:ring-2 focus:ring-[#51439A]/10 transition-all"
        />
        <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-[#94A3B8] bg-[#F1F5F9] border border-[#E2E8F0] rounded px-1.5 py-0.5 font-mono hidden sm:flex">
          ⌘K
        </kbd>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Icon Buttons */}
      <div className="flex items-center gap-2">
        {/* Notifications Bell */}
        <Link
          href="/notifications"
          className="relative w-9 h-9 flex items-center justify-center rounded-xl hover:bg-[#EBF0F7] text-[#64748B] transition-colors"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />
          {/* Unread dot */}
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#E83F5D] border-2 border-[#F7F9FC]" />
        </Link>

        {/* Settings */}
        <Link
          href="/settings"
          className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-[#EBF0F7] text-[#64748B] transition-colors"
          aria-label="Settings"
        >
          <Settings className="w-5 h-5" />
        </Link>

        {/* Avatar */}
        <Link
          href="/profile"
          className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl hover:bg-[#EBF0F7] transition-colors"
        >
          <div className="w-8 h-8 rounded-full bg-[#51439A] flex items-center justify-center shrink-0">
            <span className="text-xs font-bold text-white">SA</span>
          </div>
          <div className="hidden md:block text-left">
            <p className="text-xs font-semibold text-[#142B45] leading-none">
              Super Admin
            </p>
            <p className="text-[11px] text-[#64748B] leading-none mt-0.5">
              admin@sion.app
            </p>
          </div>
        </Link>
      </div>
    </header>
  );
}

export default DashboardHeader;
