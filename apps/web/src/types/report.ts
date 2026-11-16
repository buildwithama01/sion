export type ReportStatus = "submitted" | "investigating" | "resolved";

export interface EvidenceItem {
  id: string;
  type: "image" | "video";
  uri?: string;
  title?: string;
  duration?: string;
}

export interface InvestigationLogEntry {
  id: string;
  message: string;
  author: string;
  createdAt: string;
}

export interface InvestigationCaseDetails {
  caseType: string;
  priority: string;
  fieldTeam: string;
  startedAt: string;
}

export interface ReportData {
  id: string;
  trackingId: string;
  category: string;
  summary: string;
  location: string;
  status: ReportStatus;
  evidenceCount: number;
  hasVideo?: boolean;
  timeAgo: string;
  date?: string;
  description?: string;
  isAnonymous?: boolean;
  reporterName?: string;
  reporterEmail?: string;
  evidenceItems?: EvidenceItem[];
  investigationLog?: InvestigationLogEntry[];
  investigationCase?: InvestigationCaseDetails;
}

export const REPORT_CATEGORIES = [
  "Road Hazard",
  "Security Concern",
  "Fire Alert",
  "Medical Emergency",
  "Public Safety",
  "Infrastructure",
  "Weather & Flood",
  "Environmental",
  "Other",
] as const;

export type ReportCategory = (typeof REPORT_CATEGORIES)[number];

export const MOCK_REPORTS: ReportData[] = [
  {
    id: "rep-1",
    trackingId: "#SN-8492",
    category: "Road Hazard",
    summary: "Large open pothole causing vehicle tire damage near bus terminal",
    location: "Civic Bus Station, Victoria Island",
    status: "investigating",
    evidenceCount: 3,
    hasVideo: true,
    timeAgo: "42m ago",
    date: "Nov 12, 2026 • 10:45 AM",
    description:
      "A deep cave-in pothole on the right turning lane directly before the bus terminal entrance. Multiple vehicles have suffered popped tires. No warning markers present.",
    reporterName: "Chukwuemeka Obi",
    reporterEmail: "c.obi@email.com",
    isAnonymous: false,
    evidenceItems: [
      { id: "ev-1", type: "image", title: "Pothole depth overview" },
      { id: "ev-2", type: "image", title: "Damaged car tire" },
      {
        id: "ev-3",
        type: "video",
        title: "Traffic slowing down",
        duration: "0:32",
      },
    ],
  },
  {
    id: "rep-2",
    trackingId: "#SN-8430",
    category: "Public Safety",
    summary: "Broken streetlight cluster fixed after community alert",
    location: "Ahmadu Bello Way, Block 5",
    status: "resolved",
    evidenceCount: 1,
    hasVideo: false,
    timeAgo: "3h ago",
    date: "Nov 12, 2026 • 08:15 AM",
    description:
      "Five continuous streetlights were non-functional for three nights, creating a dark accident-prone blind spot. Public works dispatched repair crew and restored illumination.",
    reporterName: "Fatima Yusuf",
    reporterEmail: null as unknown as string,
    isAnonymous: false,
    evidenceItems: [
      { id: "ev-4", type: "image", title: "Restored lights at night" },
    ],
  },
  {
    id: "rep-3",
    trackingId: "#SN-8319",
    category: "Security Concern",
    summary: "Suspicious vehicle idling with obscured license plates",
    location: "Adetokunbo Ademola St",
    status: "submitted",
    evidenceCount: 2,
    hasVideo: true,
    timeAgo: "Yesterday",
    date: "Nov 11, 2026 • 09:20 PM",
    description:
      "Unmarked black SUV parked without lights outside commercial bank driveway for over 45 minutes during evening hours. Reported for patrol verification.",
    reporterName: null as unknown as string,
    isAnonymous: true,
    evidenceItems: [
      { id: "ev-5", type: "image", title: "Vehicle rear view" },
      {
        id: "ev-6",
        type: "video",
        title: "Vehicle departure clip",
        duration: "0:18",
      },
    ],
  },
  {
    id: "rep-4",
    trackingId: "#SN-8204",
    category: "Fire Alert",
    summary: "Transformer sparking intermittently with electrical smoke",
    location: "Ozumba Mbadiwe Ave",
    status: "investigating",
    evidenceCount: 2,
    hasVideo: true,
    timeAgo: "2 days ago",
    date: "Nov 10, 2026 • 04:30 PM",
    description:
      "Distribution transformer emitting loud popping sounds, sparks, and localized smoke near pedestrian crossing. Fire station and power utility alerted.",
    reporterName: "Taiwo Adeleke",
    reporterEmail: "t.adeleke@email.com",
    isAnonymous: false,
    evidenceItems: [
      { id: "ev-7", type: "image", title: "Transformer pole base" },
      {
        id: "ev-8",
        type: "video",
        title: "Sparking event recording",
        duration: "0:22",
      },
    ],
  },
  {
    id: "rep-5",
    trackingId: "#SN-8190",
    category: "Medical Emergency",
    summary: "Pedestrian collapsed and unresponsive at Falomo roundabout",
    location: "Falomo Roundabout, Ikoyi",
    status: "resolved",
    evidenceCount: 0,
    hasVideo: false,
    timeAgo: "2 days ago",
    date: "Nov 10, 2026 • 01:12 PM",
    description:
      "Elderly man collapsed at the crosswalk. Emergency medical services responded within 8 minutes. Patient stabilized and transported to Island General Hospital.",
    reporterName: "Ngozi Eze",
    reporterEmail: "n.eze@email.com",
    isAnonymous: false,
    evidenceItems: [],
  },
  {
    id: "rep-6",
    trackingId: "#SN-8102",
    category: "Infrastructure",
    summary: "Broken water main flooding road and causing sinkhole risk",
    location: "Broad Street, Lagos Island",
    status: "submitted",
    evidenceCount: 4,
    hasVideo: true,
    timeAgo: "3 days ago",
    date: "Nov 09, 2026 • 11:00 AM",
    description:
      "Major water pipe burst beneath Broad Street causing roadway flooding and visible road surface depression near Bank of Nigeria junction.",
    reporterName: null as unknown as string,
    isAnonymous: true,
    evidenceItems: [
      { id: "ev-9", type: "image", title: "Flooded road surface" },
      { id: "ev-10", type: "image", title: "Road depression close-up" },
      { id: "ev-11", type: "image", title: "Water flow direction" },
      {
        id: "ev-12",
        type: "video",
        title: "Burst main overflow",
        duration: "0:45",
      },
    ],
  },
];
