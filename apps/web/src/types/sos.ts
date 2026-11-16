export type SOSEventStatus = "active" | "contained" | "resolved";
export type SOSTriggerType = "manual" | "auto" | "fall" | "silent_panic";

export interface EmergencyContactInfo {
  name: string;
  phone: string;
  relationship: string;
  isPrimary?: boolean;
}

export interface SOSEvent {
  id: string;
  trackingId: string;
  userId: string;
  userName: string;
  userPhone: string;
  deviceId: string;
  deviceBattery: number;
  triggerType: SOSTriggerType;
  status: SOSEventStatus;
  location: string;
  coordinates?: { lat: number; lng: number };
  heartRate?: number;
  temperature?: number;
  timeAgo: string;
  timestamp: string;
  dispatchedUnit?: string;
  dispatchedAt?: string;
  audioRecordingAvailable?: boolean;
  audioDuration?: string;
  silentPanic: boolean;
  notes?: string;
  emergencyContacts: EmergencyContactInfo[];
}

export const MOCK_SOS_EVENTS: SOSEvent[] = [
  {
    id: "sos-1",
    trackingId: "SOS-9912",
    userId: "usr-204",
    userName: "Amaka Okonkwo",
    userPhone: "+234 803 441 9920",
    deviceId: "SB-00412",
    deviceBattery: 78,
    triggerType: "manual",
    status: "active",
    location: "Lekki-Epe Expressway, Near Toll Plaza, Lekki",
    coordinates: { lat: 6.4358, lng: 3.4735 },
    heartRate: 124,
    temperature: 37.1,
    timeAgo: "2m ago",
    timestamp: "Nov 13, 2026 • 02:40 AM",
    dispatchedUnit: "Sector Rapid Unit 04",
    dispatchedAt: "02:41 AM",
    audioRecordingAvailable: true,
    audioDuration: "0:45",
    silentPanic: false,
    notes: "Repeated manual trigger via SafeBand triple-click. Wearer heart rate elevated.",
    emergencyContacts: [
      {
        name: "Dr. Okey Okonkwo",
        phone: "+234 802 123 4567",
        relationship: "Family (Spouse)",
        isPrimary: true,
      },
      {
        name: "Lekki Estate Security Lead",
        phone: "+234 809 988 7766",
        relationship: "Community Marshall",
        isPrimary: false,
      },
    ],
  },
  {
    id: "sos-2",
    trackingId: "SOS-9877",
    userId: "usr-182",
    userName: "Emeka Nwachukwu",
    userPhone: "+234 812 555 7890",
    deviceId: "SB-00388",
    deviceBattery: 42,
    triggerType: "auto",
    status: "active",
    location: "Broad Street, Lagos Island Commercial District",
    coordinates: { lat: 6.4531, lng: 3.3958 },
    heartRate: 46,
    temperature: 35.8,
    timeAgo: "15m ago",
    timestamp: "Nov 13, 2026 • 02:27 AM",
    dispatchedUnit: "Island Mobile Paramedics 02",
    dispatchedAt: "02:30 AM",
    audioRecordingAvailable: false,
    silentPanic: false,
    notes: "Severe bradycardia alarm auto-tripped by SafeBand biometric sensor. Responders en route.",
    emergencyContacts: [
      {
        name: "Chinyere Nwachukwu",
        phone: "+234 813 987 6543",
        relationship: "Family (Sister)",
        isPrimary: true,
      },
    ],
  },
  {
    id: "sos-3",
    trackingId: "SOS-9810",
    userId: "usr-095",
    userName: "Fatima Abubakar",
    userPhone: "+234 805 111 2233",
    deviceId: "SB-00301",
    deviceBattery: 91,
    triggerType: "fall",
    status: "contained",
    location: "Airport Road, Terminal 2 Pedestrian Walkway, Ikeja",
    coordinates: { lat: 6.5774, lng: 3.3211 },
    heartRate: 88,
    temperature: 36.6,
    timeAgo: "1h ago",
    timestamp: "Nov 13, 2026 • 01:42 AM",
    dispatchedUnit: "Airport Police & Medical Assist",
    dispatchedAt: "01:46 AM",
    audioRecordingAvailable: true,
    audioDuration: "1:12",
    silentPanic: false,
    notes: "Sudden acceleration impact followed by 45s immobility. Airport patrol reached citizen; under observation.",
    emergencyContacts: [
      {
        name: "Ibrahim Abubakar",
        phone: "+234 803 777 8899",
        relationship: "Family (Father)",
        isPrimary: true,
      },
    ],
  },
  {
    id: "sos-4",
    trackingId: "SOS-9764",
    userId: "usr-310",
    userName: "David Oshodi",
    userPhone: "+234 809 332 1100",
    deviceId: "SB-00519",
    deviceBattery: 65,
    triggerType: "silent_panic",
    status: "contained",
    location: "Adeola Odeku St, Victoria Island",
    coordinates: { lat: 6.4291, lng: 3.4219 },
    heartRate: 110,
    temperature: 36.9,
    timeAgo: "3h ago",
    timestamp: "Nov 12, 2026 • 11:35 PM",
    dispatchedUnit: "VI Rapid Crime Intercept",
    dispatchedAt: "11:38 PM",
    audioRecordingAvailable: true,
    audioDuration: "2:04",
    silentPanic: true,
    notes: "Silent panic protocol initiated without audible wrist buzzer. Surrounding audio recorded.",
    emergencyContacts: [
      {
        name: "Bolanle Oshodi",
        phone: "+234 802 888 3344",
        relationship: "Family (Spouse)",
        isPrimary: true,
      },
    ],
  },
  {
    id: "sos-5",
    trackingId: "SOS-9620",
    userId: "usr-144",
    userName: "Kelechi Nwosu",
    userPhone: "+234 818 900 1234",
    deviceId: "SB-00214",
    deviceBattery: 85,
    triggerType: "manual",
    status: "resolved",
    location: "Adetokunbo Ademola St, Victoria Island",
    coordinates: { lat: 6.4344, lng: 3.4322 },
    heartRate: 74,
    temperature: 36.5,
    timeAgo: "6h ago",
    timestamp: "Nov 12, 2026 • 08:20 PM",
    dispatchedUnit: "Sector Patrol 01",
    dispatchedAt: "08:23 PM",
    audioRecordingAvailable: true,
    audioDuration: "0:30",
    silentPanic: false,
    notes: "Accidental button depression during luggage handling. Contact confirmed citizen safe.",
    emergencyContacts: [
      {
        name: "Dr. Nkem Nwosu",
        phone: "+234 807 654 3210",
        relationship: "Physician",
        isPrimary: true,
      },
    ],
  },
];
