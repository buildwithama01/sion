export type UserStatus = "active" | "suspended" | "pending_verification";
export type UserRole = "citizen" | "verified_responder" | "warden";

export interface UserEmergencyContact {
  name: string;
  phone: string;
  relationship: string;
}

export interface UserItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatarUrl?: string;
  status: UserStatus;
  role: UserRole;
  joinedDate: string;
  lastActive: string;
  location: string;
  hasSafeBand: boolean;
  safeBandId?: string;
  reportsSubmitted: number;
  sosActivations: number;
  emergencyContactsCount: number;
  isVerified: boolean;
  notes?: string;
}

export const MOCK_USERS: UserItem[] = [
  {
    id: "usr-101",
    name: "David McAnthony",
    email: "davidmcanthony@gmail.com",
    phone: "+234 802 123 4567",
    avatarUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    status: "active",
    role: "citizen",
    joinedDate: "Jan 14, 2026",
    lastActive: "10 mins ago",
    location: "Victoria Island, Lagos",
    hasSafeBand: true,
    safeBandId: "SB-00892",
    reportsSubmitted: 6,
    sosActivations: 0,
    emergencyContactsCount: 3,
    isVerified: true,
    notes: "Active community member. Frequent contributor of road hazard reports.",
  },
  {
    id: "usr-204",
    name: "Amaka Okonkwo",
    email: "amaka.okonkwo@gmail.com",
    phone: "+234 803 441 9920",
    status: "active",
    role: "citizen",
    joinedDate: "Mar 02, 2026",
    lastActive: "2 mins ago",
    location: "Lekki Phase 1, Lagos",
    hasSafeBand: true,
    safeBandId: "SB-00412",
    reportsSubmitted: 2,
    sosActivations: 1,
    emergencyContactsCount: 2,
    isVerified: true,
    notes: "Activated SafeBand distress beacon today. Responders assisted.",
  },
  {
    id: "usr-182",
    name: "Emeka Nwachukwu",
    email: "emeka.nwachukwu@yahoo.com",
    phone: "+234 812 555 7890",
    status: "active",
    role: "citizen",
    joinedDate: "Feb 18, 2026",
    lastActive: "15 mins ago",
    location: "Broad Street, Lagos Island",
    hasSafeBand: true,
    safeBandId: "SB-00388",
    reportsSubmitted: 4,
    sosActivations: 1,
    emergencyContactsCount: 1,
    isVerified: true,
    notes: "SafeBand vitals monitor active.",
  },
  {
    id: "usr-095",
    name: "Fatima Abubakar",
    email: "fatima.abubakar@outlook.com",
    phone: "+234 805 111 2233",
    status: "active",
    role: "citizen",
    joinedDate: "Nov 04, 2025",
    lastActive: "1 hour ago",
    location: "Ikeja GRA, Lagos",
    hasSafeBand: true,
    safeBandId: "SB-00301",
    reportsSubmitted: 11,
    sosActivations: 1,
    emergencyContactsCount: 2,
    isVerified: true,
    notes: "Community safety lead for Ikeja North district.",
  },
  {
    id: "usr-310",
    name: "David Oshodi",
    email: "d.oshodi@enterprise.ng",
    phone: "+234 809 332 1100",
    status: "suspended",
    role: "citizen",
    joinedDate: "Apr 22, 2026",
    lastActive: "3 days ago",
    location: "Adeola Odeku, Victoria Island",
    hasSafeBand: false,
    reportsSubmitted: 8,
    sosActivations: 0,
    emergencyContactsCount: 1,
    isVerified: false,
    notes: "Suspended due to repeated false alarms and policy violations.",
  },
  {
    id: "usr-405",
    name: "Chukwuemeka Obi",
    email: "c.obi@email.com",
    phone: "+234 801 998 7766",
    status: "active",
    role: "verified_responder",
    joinedDate: "Dec 10, 2025",
    lastActive: "40 mins ago",
    location: "Onikan, Lagos Island",
    hasSafeBand: true,
    safeBandId: "SB-00714",
    reportsSubmitted: 15,
    sosActivations: 0,
    emergencyContactsCount: 4,
    isVerified: true,
    notes: "Certified volunteer first responder credentialed with local clinic.",
  },
  {
    id: "usr-512",
    name: "Ngozi Eze",
    email: "n.eze@email.com",
    phone: "+234 808 345 6789",
    status: "pending_verification",
    role: "citizen",
    joinedDate: "Nov 12, 2026",
    lastActive: "5 hours ago",
    location: "Ikoyi, Lagos",
    hasSafeBand: false,
    reportsSubmitted: 1,
    sosActivations: 0,
    emergencyContactsCount: 1,
    isVerified: false,
    notes: "Phone OTP verified, awaiting identity document review.",
  },
];
