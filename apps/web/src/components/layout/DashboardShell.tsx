"use client";

import { ComingSoonProvider } from "@/components/common/Modal";
import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { DashboardSidebar } from "@/components/layout/DashboardSidebar";
import React, { Suspense, useState } from "react";

export interface DashboardShellProps {
  children: React.ReactNode;
}

export function DashboardShell({ children }: DashboardShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <ComingSoonProvider>
      <div className="flex h-screen gap-3 overflow-hidden bg-white">
        {/* Sidebar: Persistent on desktop, full-screen slide-over on mobile */}
        <Suspense fallback={null}>
          <DashboardSidebar
            mobileOpen={mobileOpen}
            onCloseMobile={() => setMobileOpen(false)}
          />
        </Suspense>

        {/* Main Content Column */}
        <div className="flex min-w-0 flex-1 flex-col gap-3 overflow-hidden">
          {/* Top Header Bar */}
          <DashboardHeader onOpenMobileSidebar={() => setMobileOpen(true)} />

          {/* Scrollable Page Content */}
          <main className="dashboard-scrollbar mx-3 mb-3 flex-1 overflow-y-auto rounded-2xl bg-background px-4 sm:px-6 py-6">
            {children}
          </main>
        </div>
      </div>
    </ComingSoonProvider>
  );
}

export default DashboardShell;
