import { StaffRole } from "./admin";

export interface AdminSession {
  id: string;
  device: string;
  browser: string;
  ip: string;
  location: string;
  current: boolean;
  lastActive: string;
}

export interface AdminActivityItem {
  id: string;
  action: string;
  target: string;
  timestamp: string;
  ip: string;
}

export interface AdminProfile {
  id: string;
  badgeNumber: string;
  name: string;
  email: string;
  phone: string;
  role: StaffRole;
  department: string;
  jurisdiction: string;
  avatarUrl?: string;
  twoFactorEnabled: boolean;
  twoFactorMethod: "authenticator" | "sms" | "hardware_key";
  twoFactorLastVerified: string;
  backupCodesRemaining: number;
  backupCodes: string[];
  activeSessions: AdminSession[];
  recentActivity: AdminActivityItem[];
  preferences: {
    soundAlerts: boolean;
    desktopNotifications: boolean;
    emailSummaries: boolean;
    autoLockMinutes: number;
  };
}

export const MOCK_ADMIN_PROFILE: AdminProfile = {
  id: "stf-001",
  badgeNumber: "SION-CMD-902",
  name: "Amina Bello",
  email: "a.bello@sion.app",
  phone: "+234 802 998 1122",
  role: "Admin",
  department: "Executive Security Directorate",
  jurisdiction: "All Districts (Central Command)",
  twoFactorEnabled: true,
  twoFactorMethod: "authenticator",
  twoFactorLastVerified: "Today at 08:30 AM",
  backupCodesRemaining: 8,
  backupCodes: [
    "9A82-441F",
    "7C33-819B",
    "22DE-9004",
    "5B81-6721",
    "4410-AE89",
    "601B-33DF",
    "1198-44A2",
    "8842-77EC",
  ],
  activeSessions: [
    {
      id: "sess-1",
      device: "Windows 11 Workstation",
      browser: "Google Chrome 130.0",
      ip: "197.255.14.88",
      location: "Accra, Ghana (Command Center HQ)",
      current: true,
      lastActive: "Active now",
    },
    {
      id: "sess-2",
      device: "iPad Pro 12.9 (Field Response)",
      browser: "Mobile Safari 18.1",
      ip: "41.66.128.22",
      location: "Accra Central Sector",
      current: false,
      lastActive: "Yesterday at 18:40",
    },
    {
      id: "sess-3",
      device: "MacBook Pro M2",
      browser: "Firefox 132.0",
      ip: "102.176.65.14",
      location: "East Legon, Accra",
      current: false,
      lastActive: "3 days ago",
    },
  ],
  recentActivity: [
    {
      id: "act-1",
      action: "Published Flash Flood Alert",
      target: "ALT-2024-001 (12 Districts)",
      timestamp: "21 mins ago",
      ip: "197.255.14.88",
    },
    {
      id: "act-2",
      action: "Dispatched Rapid Unit 4 to SOS",
      target: "SOS-7731 (SafeBand SB-00112)",
      timestamp: "2 hrs ago",
      ip: "197.255.14.88",
    },
    {
      id: "act-3",
      action: "Invited Staff Moderator",
      target: "Yaw Amponsah (yaw.amponsah@sion.gov.gh)",
      timestamp: "5 hrs ago",
      ip: "197.255.14.88",
    },
    {
      id: "act-4",
      action: "Reinstated User Account",
      target: "Kofi Asante (USR-3892)",
      timestamp: "Yesterday",
      ip: "197.255.14.88",
    },
  ],
  preferences: {
    soundAlerts: true,
    desktopNotifications: true,
    emailSummaries: true,
    autoLockMinutes: 15,
  },
};
