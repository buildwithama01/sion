"use client";

import { SionLogo } from "@/components/common/SionLogo";
import {
  Bell,
  FileText,
  LayoutDashboard,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Phone,
  Settings,
  Siren,
  UserCog,
  Users,
  Watch,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: string | number;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

const NAV: NavSection[] = [
  {
    title: "Overview",
    items: [
      {
        label: "Dashboard",
        href: "/dashboard",
        icon: <LayoutDashboard className="w-4 h-4" />,
      },
    ],
  },
  {
    title: "Operations",
    items: [
      {
        label: "Reports",
        href: "/reports",
        icon: <FileText className="w-4 h-4" />,
      },
      {
        label: "Emergencies",
        href: "/emergencies",
        icon: <Siren className="w-4 h-4" />,
      },
      {
        label: "Alerts",
        href: "/alerts",
        icon: <Bell className="w-4 h-4" />,
      },
    ],
  },
  {
    title: "Users & Devices",
    items: [
      {
        label: "Users",
        href: "/users",
        icon: <Users className="w-4 h-4" />,
      },
      {
        label: "SafeBands",
        href: "/safebands",
        icon: <Watch className="w-4 h-4" />,
      },
      {
        label: "Emergency Contacts",
        href: "/emergency-contacts",
        icon: <Phone className="w-4 h-4" />,
      },
    ],
  },
  {
    title: "Administration",
    items: [
      {
        label: "Staff",
        href: "/staff",
        icon: <UserCog className="w-4 h-4" />,
      },
      {
        label: "Notifications",
        href: "/notifications",
        icon: <Bell className="w-4 h-4" />,
      },
    ],
  },
];

export interface DashboardSidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export function DashboardSidebar({
  mobileOpen = false,
  onCloseMobile,
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  // Close mobile sidebar on route change
  useEffect(() => {
    onCloseMobile?.();
  }, [pathname]);

  // Close mobile sidebar on Escape key
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && mobileOpen) {
        onCloseMobile?.();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen, onCloseMobile]);

  // Lock body scroll when mobile sidebar is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      <div
        aria-hidden="true"
        onClick={onCloseMobile}
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-xs transition-opacity duration-300 lg:hidden ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Sidebar Container: Full-screen overlay on mobile, persistent on desktop */}
      <aside
        className={`dashboard-scrollbar fixed inset-0 z-50 flex h-full w-full flex-col overflow-y-auto bg-background p-4 sm:p-6 transition-transform duration-300 ease-in-out lg:static lg:inset-auto lg:z-0 lg:my-3 lg:ml-3 lg:top-3 lg:h-[calc(100vh-1.5rem)] lg:shrink-0 lg:rounded-2xl lg:p-0 ${
          mobileOpen
            ? "translate-x-0 pointer-events-auto"
            : "-translate-x-full pointer-events-none lg:translate-x-0 lg:pointer-events-auto"
        } ${collapsed ? "lg:w-[4.5rem]" : "lg:w-64"}`}
      >
        {/* Brand Header */}
        <div
          className={`flex items-center px-3 py-4 ${
            collapsed
              ? "lg:flex-col lg:gap-3 justify-between"
              : "justify-between"
          }`}
        >
          {/* Logo on Mobile (always full) */}
          <div className="lg:hidden">
            <SionLogo size="sm" theme="light" variant="full" showTagline />
          </div>

          {/* Logo on Desktop (collapsible) */}
          <div className="hidden lg:block">
            <SionLogo
              size="sm"
              theme="light"
              variant={collapsed ? "mark" : "full"}
              showTagline={!collapsed}
            />
          </div>

          {/* Desktop collapse toggle */}
          <button
            type="button"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            onClick={() => setCollapsed((current) => !current)}
            className="hidden lg:flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-[#F7F9FC] hover:text-[#142B45]"
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>

          {/* Mobile close button */}
          <button
            type="button"
            aria-label="Close sidebar menu"
            onClick={onCloseMobile}
            className="flex lg:hidden h-10 w-10 shrink-0 items-center justify-center text-[#142B45] transition-colors"
          >
            <X className="h-7 w-7" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-5 px-2 py-4">
          {NAV.map((section) => (
            <div key={section.title}>
              {/* Title: always shown on mobile, conditional on desktop */}
              <p
                className={`mb-1.5 px-2 text-[10px] font-bold uppercase tracking-widest text-[#94A3B8] ${
                  collapsed ? "lg:hidden" : "block"
                }`}
              >
                {section.title}
              </p>
              <ul className="space-y-1">
                {section.items.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => onCloseMobile?.()}
                        title={collapsed ? item.label : undefined}
                        className={`flex items-center rounded-xl py-2.5 text-sm font-medium transition-colors ${
                          collapsed
                            ? "lg:justify-center lg:px-0 gap-3 px-3"
                            : "gap-3 px-3"
                        } ${
                          active
                            ? "bg-[#51439A] text-white"
                            : "text-[#64748B] hover:bg-[#F7F9FC] hover:text-[#142B45]"
                        }`}
                      >
                        <span
                          className={active ? "text-white" : "text-[#94A3B8]"}
                        >
                          {item.icon}
                        </span>
                        <span
                          className={`flex-1 ${collapsed ? "lg:hidden" : "block"}`}
                        >
                          {item.label}
                        </span>
                        {item.badge !== undefined && (
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              collapsed ? "lg:hidden" : "inline-block"
                            } ${
                              active
                                ? "bg-white/20 text-white"
                                : "bg-[#F1F5F9] text-[#64748B]"
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Bottom Actions */}
        <div className="space-y-1 px-2 py-4 border-t border-[#E2E8F0]/50 lg:border-t-0">
          <Link
            href="/settings"
            onClick={() => onCloseMobile?.()}
            title={collapsed ? "Settings" : undefined}
            className={`flex items-center rounded-xl py-2.5 text-sm font-medium transition-colors ${
              isActive("/settings")
                ? "bg-[#51439A]/10 text-[#51439A]"
                : "text-[#64748B] hover:bg-[#F7F9FC] hover:text-[#142B45]"
            } ${collapsed ? "lg:justify-center lg:px-0 gap-3 px-3" : "gap-3 px-3"}`}
          >
            <Settings
              className={`w-4 h-4 ${
                isActive("/settings") ? "text-[#51439A]" : "text-[#94A3B8]"
              }`}
            />
            <span className={collapsed ? "lg:hidden" : "inline"}>Settings</span>
          </Link>
          <Link
            href="/login"
            onClick={() => onCloseMobile?.()}
            title={collapsed ? "Sign Out" : undefined}
            className={`flex items-center rounded-xl py-2.5 text-sm font-medium text-[#64748B] transition-colors hover:bg-rose-50 hover:text-[#E83F5D] ${
              collapsed ? "lg:justify-center lg:px-0 gap-3 px-3" : "gap-3 px-3"
            }`}
          >
            <LogOut className="w-4 h-4 text-[#94A3B8]" />
            <span className={collapsed ? "lg:hidden" : "inline"}>Sign Out</span>
          </Link>
        </div>

        {/* Mobile App Promo */}
        <div
          className={`mx-3 mb-4 rounded-2xl bg-gradient-to-br from-[#51439A] to-[#2E2368] p-4 text-white ${
            collapsed ? "lg:hidden" : "block"
          }`}
        >
          <p className="text-[11px] font-semibold leading-snug">
            Download the SION mobile app for field response
          </p>
          <p className="text-[10px] text-white/70 mt-1">
            See Something. Say Something.
          </p>
        </div>
      </aside>
    </>
  );
}

export default DashboardSidebar;
