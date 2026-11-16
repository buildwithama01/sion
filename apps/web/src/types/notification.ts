export type DeliveryStatus = "delivered" | "sent" | "failed" | "pending";
export type NotificationChannel = "push" | "sms" | "safeband" | "email";
export type NotificationType = "alert" | "report" | "sos" | "system";

export interface NotificationLog {
  id: string;
  trackingId: string;
  type: NotificationType;
  title: string;
  message: string;
  recipientGroup: string;
  recipientCount: number;
  channels: NotificationChannel[];
  status: DeliveryStatus;
  sentAt: string;
  timeAgo: string;
  deliveredCount: number;
  failedCount: number;
  openRate?: string;
  referenceId?: string;
}

export const MOCK_NOTIFICATIONS: NotificationLog[] = [
  {
    id: "nt-1",
    trackingId: "NOTIF-4412",
    type: "alert",
    title: "Critical Threat Broadcast: Commercial Ave",
    message: "Armed activity reported. Civilians urged to avoid perimeter or shelter indoors.",
    recipientGroup: "Zone 1 Victoria Island Residents & SafeBand Wearers",
    recipientCount: 14250,
    channels: ["push", "safeband", "sms"],
    status: "delivered",
    sentAt: "Nov 13, 2026 • 11:28 AM",
    timeAgo: "6m ago",
    deliveredCount: 14108,
    failedCount: 142,
    openRate: "94.2%",
    referenceId: "ALT-8812",
  },
  {
    id: "nt-2",
    trackingId: "NOTIF-4408",
    type: "report",
    title: "Report Status Update: #SN-8492 Under Investigation",
    message: "Your incident report #SN-8492 (Road Hazard at Civic Bus Station) has been assigned to Public Works Unit 04.",
    recipientGroup: "Direct Citizen: Chukwuemeka Obi",
    recipientCount: 1,
    channels: ["push", "email"],
    status: "delivered",
    sentAt: "Nov 13, 2026 • 10:52 AM",
    timeAgo: "42m ago",
    deliveredCount: 1,
    failedCount: 0,
    openRate: "100%",
    referenceId: "rep-1",
  },
  {
    id: "nt-3",
    trackingId: "NOTIF-4401",
    type: "sos",
    title: "SafeBand SOS Trigger: Amaka Okonkwo",
    message: "Distress beacon initiated at Lekki-Epe Expressway. First responders and primary contacts alerted.",
    recipientGroup: "Emergency Contacts & Lekki Sector Dispatch",
    recipientCount: 4,
    channels: ["sms", "push", "safeband"],
    status: "delivered",
    sentAt: "Nov 13, 2026 • 02:40 AM",
    timeAgo: "2h ago",
    deliveredCount: 4,
    failedCount: 0,
    openRate: "100%",
    referenceId: "sos-1",
  },
  {
    id: "nt-4",
    trackingId: "NOTIF-4389",
    type: "alert",
    title: "Traffic Warning: Ring Road Overpass",
    message: "Severed power cable blocking 2 lanes. Diversions active via Ahmadu Bello Way.",
    recipientGroup: "Commuters in 800m Radius",
    recipientCount: 8900,
    channels: ["push"],
    status: "delivered",
    sentAt: "Nov 13, 2026 • 11:04 AM",
    timeAgo: "3h ago",
    deliveredCount: 8750,
    failedCount: 150,
    openRate: "81.6%",
    referenceId: "ALT-8804",
  },
  {
    id: "nt-5",
    trackingId: "NOTIF-4370",
    type: "system",
    title: "SafeBand Firmware Sync Completed",
    message: "SafeBand OS v2.4.1 biometric calibration completed for paired wearable devices.",
    recipientGroup: "All Registered SafeBand Wearers",
    recipientCount: 5120,
    channels: ["push", "safeband"],
    status: "delivered",
    sentAt: "Nov 12, 2026 • 09:00 PM",
    timeAgo: "Yesterday",
    deliveredCount: 5090,
    failedCount: 30,
    openRate: "76.4%",
  },
  {
    id: "nt-6",
    trackingId: "NOTIF-4362",
    type: "alert",
    title: "SMS Network Override Cell Broadcast",
    message: "Coastal flood alert broadcast sent to regional telecom carrier towers.",
    recipientGroup: "Broad Network Subscribed SIMs",
    recipientCount: 22100,
    channels: ["sms"],
    status: "failed",
    sentAt: "Nov 12, 2026 • 06:15 PM",
    timeAgo: "Yesterday",
    deliveredCount: 18450,
    failedCount: 3650,
    openRate: "--",
    referenceId: "ALT-8790",
  },
];
