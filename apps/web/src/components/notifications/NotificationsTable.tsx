"use client";

import { Pagination } from "@/components/common/Pagination";
import { DeliveryStatusBadge } from "@/components/notifications/DeliveryStatusBadge";
import type {
  NotificationChannel,
  NotificationLog,
  NotificationType,
} from "@/types/notification";
import {
  Bell,
  Eye,
  FileText,
  Mail,
  MessageSquare,
  ShieldAlert,
  Smartphone,
  Users,
  Watch,
} from "lucide-react";
import React, { useState } from "react";

export interface NotificationsTableProps {
  notifications: NotificationLog[];
  selectedId?: string;
  onSelect: (item: NotificationLog) => void;
}

const TYPE_CONFIG: Record<
  NotificationType,
  { label: string; icon: React.ReactNode; bg: string; text: string }
> = {
  alert: {
    label: "Safety Alert",
    icon: <Bell className="w-3.5 h-3.5" />,
    bg: "bg-[#E83F5D]/10",
    text: "text-[#E83F5D]",
  },
  report: {
    label: "Citizen Report",
    icon: <FileText className="w-3.5 h-3.5" />,
    bg: "bg-[#51439A]/10",
    text: "text-[#51439A]",
  },
  sos: {
    label: "SafeBand SOS",
    icon: <ShieldAlert className="w-3.5 h-3.5" />,
    bg: "bg-rose-100",
    text: "text-rose-700",
  },
  system: {
    label: "System",
    icon: <Smartphone className="w-3.5 h-3.5" />,
    bg: "bg-slate-100",
    text: "text-slate-700",
  },
};

const CHANNEL_ICONS: Record<NotificationChannel, React.ReactNode> = {
  push: <Smartphone className="w-3.5 h-3.5" />,
  sms: <MessageSquare className="w-3.5 h-3.5" />,
  safeband: <Watch className="w-3.5 h-3.5" />,
  email: <Mail className="w-3.5 h-3.5" />,
};

export function NotificationsTable({
  notifications,
  selectedId,
  onSelect,
}: NotificationsTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  if (notifications.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-[#E2E8F0] py-20 px-4 text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#F7F9FC] flex items-center justify-center mx-auto mb-3">
          <Bell className="w-7 h-7 text-[#94A3B8]" />
        </div>
        <p className="text-sm font-semibold text-[#142B45]">
          No broadcast notifications found
        </p>
        <p className="text-xs text-[#64748B] mt-1">
          Dispatched push messages and emergency broadcasts will appear here.
        </p>
      </div>
    );
  }

  const totalPages = Math.ceil(notifications.length / pageSize) || 1;
  const validCurrentPage = Math.min(currentPage, totalPages);
  const paginatedNotifications = notifications.slice(
    (validCurrentPage - 1) * pageSize,
    validCurrentPage * pageSize,
  );

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden">
      {/* Desktop Header */}
      <div className="hidden lg:grid grid-cols-[1.4fr_2fr_1.2fr_1.2fr_1fr_90px] gap-4 px-5 py-3.5 bg-[#F7F9FC] border-b border-[#E2E8F0] text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]">
        <span>Category</span>
        <span>Notification Subject</span>
        <span>Broadcast Channels</span>
        <span>Recipients Reach</span>
        <span>Delivery Status</span>
        <span className="text-right">Action</span>
      </div>

      {/* Rows */}
      <ul className="divide-y divide-[#F1F5F9]">
        {paginatedNotifications.map((item) => {
          const isSelected = selectedId === item.id;
          const typeConf = TYPE_CONFIG[item.type];

          return (
            <li
              key={item.id}
              onClick={() => onSelect(item)}
              className={`cursor-pointer transition-colors ${
                isSelected ? "bg-[#51439A]/5" : "hover:bg-[#F8FAFC]"
              }`}
            >
              {/* Mobile Card */}
              <div className="lg:hidden p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${typeConf.bg} ${typeConf.text}`}
                    >
                      {typeConf.icon}
                      {typeConf.label}
                    </span>
                  </div>
                  <DeliveryStatusBadge status={item.status} />
                </div>

                <p className="text-sm font-bold text-[#142B45] line-clamp-2">
                  {item.title}
                </p>

                <div className="flex items-center justify-between text-xs text-[#64748B] pt-2">
                  <div className="flex items-center gap-2">
                    {item.channels.map((ch) => (
                      <span
                        key={ch}
                        className="p-1 bg-[#F7F9FC] border border-[#E2E8F0] rounded-md text-[#51439A]"
                      >
                        {CHANNEL_ICONS[ch]}
                      </span>
                    ))}
                  </div>
                  <span>{item.sentAt}</span>
                </div>
              </div>

              {/* Desktop Row */}
              <div className="hidden lg:grid grid-cols-[1.4fr_2fr_1.2fr_1.2fr_1fr_90px] gap-4 px-5 py-4 items-center">
                {/* Category */}
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold ${typeConf.bg} ${typeConf.text}`}
                  >
                    {typeConf.icon}
                    {typeConf.label}
                  </span>
                </div>

                {/* Title & Preview */}
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#142B45] truncate">
                    {item.title}
                  </p>
                </div>

                {/* Channels */}
                <div className="flex items-center gap-2 text-[#64748B]">
                  {item.channels.map((ch) => (
                    <span
                      key={ch}
                      className="p-1.5 bg-[#F7F9FC] border border-[#E2E8F0] rounded-lg text-[#51439A]"
                    >
                      {CHANNEL_ICONS[ch]}
                    </span>
                  ))}
                </div>

                {/* Recipients */}
                <div className="min-w-0">
                  {item.recipientCount ? (
                    <div className="flex items-center gap-1 text-xs font-bold text-[#51439A]">
                      <Users className="w-3.5 h-3.5" />
                      <span>
                        {item.recipientCount.toLocaleString()} Citizens
                      </span>
                    </div>
                  ) : (
                    <span className="text-xs text-[#94A3B8]">Pending</span>
                  )}
                </div>

                {/* Delivery Status */}
                <div>
                  <DeliveryStatusBadge status={item.status} />
                </div>

                {/* Action */}
                <div className="flex justify-end">
                  <button className="flex items-center gap-1 text-xs font-semibold text-[#51439A] hover:underline px-2.5 py-1 rounded-lg transition-colors">
                    <Eye className="w-3.5 h-3.5" />
                    Details
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Pagination Footer */}
      <Pagination
        currentPage={validCurrentPage}
        totalPages={totalPages}
        totalItems={notifications.length}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        onPageSizeChange={(newSize) => {
          setPageSize(newSize);
          setCurrentPage(1);
        }}
      />
    </div>
  );
}

export default NotificationsTable;
