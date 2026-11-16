export type AlertSeverity = "critical" | "warning" | "info";
export type AlertStatus =
  | "active"
  | "contained"
  | "resolved"
  | "draft"
  | "retracted";

export interface AlertTimelineItem {
  id: string;
  time: string;
  headline: string;
  details: string;
}

export interface EmergencyNumber {
  label: string;
  number: string;
}

export interface AlertData {
  id: string;
  trackingId?: string;
  title: string;
  severity: AlertSeverity;
  category: string;
  location: string;
  radius?: string;
  timeAgo: string;
  date: string;
  status: AlertStatus;
  description: string;
  sourceAgency: string;
  safetyInstructions: string[];
  updates: AlertTimelineItem[];
  emergencyNumbers?: EmergencyNumber[];
  broadcastChannels?: string[];
  reachCount?: number;
}

export const ALERT_CATEGORIES = [
  "Security Threat",
  "Infrastructure Hazard",
  "Weather & Flood",
  "Fire Outbreak",
  "Medical & Health",
  "Traffic Disruption",
  "Public Safety Advisory",
] as const;

export const MOCK_ALERTS: AlertData[] = [
  {
    id: "alert-1",
    trackingId: "ALT-8812",
    title: "Armed incident reported near Commercial Avenue",
    severity: "critical",
    category: "Security Threat",
    location: "Commercial Ave & 4th Street, Victoria Island",
    radius: "Within 1.2 km radius",
    timeAgo: "6 mins ago",
    date: "Nov 13, 2026 • 11:28 AM",
    status: "active",
    description:
      "Security forces and rapid emergency response teams have cordoned off the intersection of Commercial Ave and 4th Street following reported armed activity. Civilians are urged to shelter in place or divert away from the perimeter.",
    sourceAgency: "State Police Command & Emergency Rescue Service",
    reachCount: 14250,
    broadcastChannels: ["In-App Push", "SMS Cell Broadcast", "SafeBand Haptic"],
    safetyInstructions: [
      "Avoid traveling toward Commercial Ave and adjacent access roads.",
      "If currently within the vicinity, seek immediate shelter indoors and stay away from exterior windows.",
      "Keep phone lines and bandwidth clear for emergency dispatches.",
      "Report any suspicious persons or unattended items via SION.",
    ],
    updates: [
      {
        id: "up-1",
        time: "11:42 AM",
        headline: "Tactical units establish inner perimeter",
        details:
          "Law enforcement has secured secondary exit corridors. Ambulance dispatch standing by at Outer Ring junction.",
      },
      {
        id: "up-2",
        time: "11:34 AM",
        headline: "Traffic diversions active on Ring Road",
        details:
          "Traffic management officials are re-routing approaching vehicles toward Ahmadu Bello Way.",
      },
      {
        id: "up-3",
        time: "11:28 AM",
        headline: "Initial verified community broadcast",
        details:
          "High-priority alert triggered following multiple corroborated citizen reports.",
      },
    ],
    emergencyNumbers: [
      { label: "Police Rapid Response", number: "112" },
      { label: "State Ambulance Command", number: "767" },
    ],
  },
  {
    id: "alert-2",
    trackingId: "ALT-8804",
    title: "Downed power line causing heavy traffic backup",
    severity: "warning",
    category: "Infrastructure Hazard",
    location: "Ring Road Overpass, Victoria Island",
    radius: "Within 800m radius",
    timeAgo: "24 mins ago",
    date: "Nov 13, 2026 • 11:04 AM",
    status: "active",
    description:
      "High-voltage transmission cable severed near the Ring Road overpass abutment. Power utility emergency crews are on site. Multiple lanes blocked.",
    sourceAgency:
      "State Electricity Distribution Company & Federal Road Safety",
    reachCount: 8900,
    broadcastChannels: ["In-App Push", "Traffic Feed"],
    safetyInstructions: [
      "Do not approach within 30 meters of any sagging or downed cables.",
      "Treat all wires and surrounding guardrails as energized and hazardous.",
      "Follow traffic diverters to avoid heavy congestion.",
    ],
    updates: [
      {
        id: "up-2-1",
        time: "11:15 AM",
        headline: "Power isolation confirmed",
        details:
          "Sector substation has de-energized line #08. Line crew clearing debris.",
      },
      {
        id: "up-2-2",
        time: "11:04 AM",
        headline: "First alert dispatched",
        details: "Traffic police establishing directional diversion.",
      },
    ],
    emergencyNumbers: [
      { label: "Power Utility Emergency Line", number: "0800-POWER-HELP" },
    ],
  },
  {
    id: "alert-3",
    trackingId: "ALT-8790",
    title: "Flash flooding advisory for low-lying coastal roads",
    severity: "info",
    category: "Weather & Flood",
    location: "Ozumba Mbadiwe & Ahmadu Bello Way",
    radius: "Lowland drainage basin",
    timeAgo: "1h ago",
    date: "Nov 13, 2026 • 10:15 AM",
    status: "contained",
    description:
      "Heavy seasonal rainfall combined with high tide has created slow drainage runoff along waterfront roads. Small vehicle drivers advised to exercise caution.",
    sourceAgency: "Hydrological Services Agency & Emergency Management",
    reachCount: 22100,
    broadcastChannels: ["In-App Push", "Public Portal"],
    safetyInstructions: [
      "Do not attempt to drive through flooded roads where water depth is unknown.",
      "Expect moderate delays along the coastal arterial roads.",
    ],
    updates: [
      {
        id: "up-3-1",
        time: "10:15 AM",
        headline: "Drainage pumps engaged",
        details:
          "Municipal drainage units have engaged auxiliary spillway pumps.",
      },
    ],
  },
  {
    id: "alert-4",
    trackingId: "ALT-8755",
    title: "Chemical storage facility vapor leak controlled",
    severity: "warning",
    category: "Public Safety Advisory",
    location: "Industrial Park, Block C, Ikeja",
    radius: "500m radius",
    timeAgo: "4h ago",
    date: "Nov 13, 2026 • 07:45 AM",
    status: "resolved",
    description:
      "A localized industrial vapor valve leak was detected and sealed by hazmat response teams. Air quality readings have returned to safe normal baseline.",
    sourceAgency: "State Environmental Protection & Fire Service",
    reachCount: 5400,
    broadcastChannels: ["In-App Push"],
    safetyInstructions: [
      "Perimeter cordons have been relaxed.",
      "Ventilate buildings if in immediate vicinity.",
    ],
    updates: [
      {
        id: "up-4-1",
        time: "08:30 AM",
        headline: "All clear given by Fire Chief",
        details: "Atmospheric monitors report zero contaminant threshold.",
      },
    ],
  },
];
