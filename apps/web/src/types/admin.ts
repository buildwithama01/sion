export type StaffRole =
  | "Admin"
  | "Emergency Dispatcher"
  | "Incident Investigator"
  | "Safety Analyst";

export type StaffStatus = "active" | "invited" | "suspended";

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: StaffRole;
  status: StaffStatus;
  department: string;
  assignedJurisdiction: string;
  lastLogin: string;
  invitedAt: string;
  twoFactorEnabled: boolean;
  avatarUrl?: string;
}

export const STAFF_ROLES: { role: StaffRole; desc: string }[] = [
  {
    role: "Admin",
    desc: "Complete operational, policy, and user management authority across all sectors.",
  },
  {
    role: "Emergency Dispatcher",
    desc: "Monitor live SafeBand SOS feeds, triage distress signals, and command first responder units.",
  },
  {
    role: "Incident Investigator",
    desc: "Review citizen incident reports, verify evidence attachments, and transition investigation statuses.",
  },
  {
    role: "Safety Analyst",
    desc: "Analyze safety heatmaps, telemetry logs, broadcast delivery metrics, and export audit ledgers.",
  },
];

export const MOCK_STAFF: StaffMember[] = [
  {
    id: "stf-001",
    name: "Amina Bello",
    email: "a.bello@sion.app",
    phone: "+234 802 998 1122",
    role: "Admin",
    status: "active",
    department: "Executive Security Directorate",
    assignedJurisdiction: "All Districts (Central Command)",
    lastLogin: "10 mins ago",
    invitedAt: "Jan 04, 2026",
    twoFactorEnabled: true,
  },
  {
    id: "stf-002",
    name: "Tariq Danjuma",
    email: "t.danjuma@sion.app",
    phone: "+234 813 445 6677",
    role: "Emergency Dispatcher",
    status: "active",
    department: "Rapid Triage & SafeBand Ops",
    assignedJurisdiction: "Lekki & Island Sector",
    lastLogin: "Just now",
    invitedAt: "Feb 10, 2026",
    twoFactorEnabled: true,
  },
  {
    id: "stf-003",
    name: "Grace Adebayo",
    email: "g.adebayo@sion.app",
    phone: "+234 809 332 5544",
    role: "Incident Investigator",
    status: "active",
    department: "Citizen Reports Oversight",
    assignedJurisdiction: "Ikeja & Mainland North",
    lastLogin: "2 hours ago",
    invitedAt: "Mar 15, 2026",
    twoFactorEnabled: true,
  },
  {
    id: "stf-004",
    name: "Chidi Nnamdi",
    email: "c.nnamdi@sion.app",
    phone: "+234 805 776 8899",
    role: "Emergency Dispatcher",
    status: "active",
    department: "Rapid Triage & SafeBand Ops",
    assignedJurisdiction: "Victoria Island Ward",
    lastLogin: "1 day ago",
    invitedAt: "Apr 01, 2026",
    twoFactorEnabled: false,
  },
  {
    id: "stf-005",
    name: "Halima Sani",
    email: "h.sani@sion.app",
    phone: "+234 807 112 3344",
    role: "Safety Analyst",
    status: "active",
    department: "Data Governance & Insights",
    assignedJurisdiction: "All Districts",
    lastLogin: "Yesterday",
    invitedAt: "May 12, 2026",
    twoFactorEnabled: true,
  },
  {
    id: "stf-006",
    name: "Kunle Williams",
    email: "k.williams@sion.app",
    phone: "+234 818 000 9988",
    role: "Incident Investigator",
    status: "invited",
    department: "Citizen Reports Oversight",
    assignedJurisdiction: "Apapa & Port Zone",
    lastLogin: "Never",
    invitedAt: "Nov 12, 2026",
    twoFactorEnabled: false,
  },
];
