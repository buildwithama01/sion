"use client";

import { AppButton } from "@/components/common/AppButton";
import { useComingSoon } from "@/components/common/Modal";
import { SlideOver } from "@/components/common/SlideOver";
import { DeliveryStatusBadge } from "@/components/notifications/DeliveryStatusBadge";
import type { NotificationLog } from "@/types/notification";
import { Radio, RotateCcw, Send, Users } from "lucide-react";
import { useState } from "react";

export interface NotificationDetailsProps {
  notification: NotificationLog | null;
  isOpen?: boolean;
  onClose: () => void;
  onRetry?: (id: string) => void;
}

export function NotificationDetails({
  notification,
  isOpen = true,
  onClose,
  onRetry,
}: NotificationDetailsProps) {
  const showComingSoon = useComingSoon();
  const [retrying, setRetrying] = useState(false);

  if (!notification) return null;

  const handleRetry = () => {
    setRetrying(true);
    setTimeout(() => {
      setRetrying(false);
      if (onRetry) onRetry(notification.id);
      showComingSoon("Notification re-dispatch is coming soon.");
    }, 600);
  };

  const deliveryRate =
    notification.recipientCount > 0
      ? Math.round(
          (notification.deliveredCount / notification.recipientCount) * 100,
        )
      : 100;

  return (
    <SlideOver
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-[#142B45]">Notification Preview</span>
          <span className="text-xs font-urbanist text-[#51439A] bg-[#51439A]/10 px-2 py-0.5 rounded-lg">
            {notification.trackingId}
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
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h1 className="text-xl font-bold text-[#142B45] truncate">
                  {notification.title}
                </h1>
                <DeliveryStatusBadge status={notification.status} />
              </div>
            </div>
          </div>

          {/* 4-Column KPI Stats Strip */}
          <div className="rounded-2xl bg-white p-4 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
            <div className="pb-3 sm:pb-0 sm:px-3 first:pl-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                RECIPIENTS
              </p>
              <p className="text-base sm:text-lg font-bold text-[#142B45] mt-0.5">
                {notification.recipientCount.toLocaleString()}
              </p>
            </div>

            <div className="py-3 sm:py-0 sm:px-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                DELIVERED
              </p>
              <p className="text-base sm:text-lg font-bold text-emerald-600 mt-0.5">
                {notification.deliveredCount.toLocaleString()}
              </p>
            </div>

            <div className="py-3 sm:py-0 sm:px-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                DROPPED / FAILED
              </p>
              <p className="text-base sm:text-lg font-bold text-[#E83F5D] mt-0.5">
                {notification.failedCount}
              </p>
            </div>

            <div className="pt-3 sm:pt-0 sm:px-3 last:pr-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                SUCCESS RATE
              </p>
              <p className="text-base sm:text-lg font-bold text-[#51439A] mt-0.5">
                {deliveryRate}%
              </p>
            </div>
          </div>

          {/* Notification Details (2-Column Key-Value Grid) */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#142B45]">
              Transmission Details
            </h3>
            <div className="rounded-2xl bg-[#F7F9FC]/60 p-4 grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6 text-xs sm:text-sm">
              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Subject Line
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block truncate">
                  {notification.title}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Recipient Target Group
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  {notification.recipientGroup}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Active Dispatch Gateways
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block capitalize">
                  {notification.channels.join(", ")}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Dispatched Timestamp
                </span>
                <span className="text-[#142B45] font-semibold mt-0.5 block">
                  {notification.sentAt}
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Gateway Priority
                </span>
                <span className="text-emerald-700 font-semibold mt-0.5 block">
                  High-Priority Emergency SLA
                </span>
              </div>

              <div className="flex justify-between sm:block">
                <span className="text-[#64748B] text-xs font-medium block">
                  Carrier Delivery Logs
                </span>
                <span className="text-[#51439A] font-semibold mt-0.5 block">
                  Telco Direct Link Confirmed
                </span>
              </div>
            </div>
          </div>

          {/* Active Highlight Card */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#142B45]">
                Delivery Gateway Pipeline
              </h3>
            </div>

            <div className="rounded-2xl bg-white p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-urbanist text-xs font-bold text-[#51439A] flex items-center gap-1.5">
                  <Radio className="w-4 h-4 text-[#51439A]" />
                  BROADCAST GATEWAY #{notification.trackingId}
                </span>
                <DeliveryStatusBadge status={notification.status} />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-[#E2E8F0] text-xs">
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    FCM Push
                  </span>
                  <span className="font-semibold text-emerald-600">
                    Delivered
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    SMS Carrier
                  </span>
                  <span className="font-semibold text-emerald-600">
                    Awaiting ACK
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    SafeBand Haptic
                  </span>
                  <span className="font-semibold text-emerald-600">
                    Synchronized
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#94A3B8] uppercase block">
                    Failed Dropped
                  </span>
                  <span className="font-semibold text-[#E83F5D]">
                    {notification.failedCount} units
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Broadcast Content Narrative */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-[#142B45]">
              Dispatched Message Body
            </h3>
            <div className="p-4 rounded-2xl bg-[#F8FAFC]">
              <p className="text-xs sm:text-sm text-[#142B45] leading-relaxed">
                {notification.message}
              </p>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="shrink-0 border-t border-[#E2E8F0] bg-[#F7F9FC] p-4 flex gap-2">
          {notification.failedCount > 0 && (
            <AppButton
              variant="primary"
              size="md"
              leftIcon={
                <RotateCcw
                  className={`w-4 h-4 ${retrying ? "animate-spin" : ""}`}
                />
              }
              isLoading={retrying}
              onClick={handleRetry}
              className="flex-1 !shadow-none rounded-full"
            >
              Retry {notification.failedCount} Failed Endpoints
            </AppButton>
          )}
          <AppButton
            variant="secondary"
            size="md"
            className={notification.failedCount > 0 ? "" : "w-full"}
            onClick={onClose}
          >
            Close Preview
          </AppButton>
        </div>
      </div>
    </SlideOver>
  );
}

export default NotificationDetails;
