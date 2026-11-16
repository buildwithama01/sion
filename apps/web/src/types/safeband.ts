export type SafeBandStatus = "connected" | "disconnected" | "low_battery" | "sos_triggered" | "unpaired";
export type HardwareModel = "SafeBand Standard" | "SafeBand Pro" | "SafeBand Enterprise";

export interface SafeBandDevice {
  id: string;
  serialNumber: string;
  model: HardwareModel;
  macAddress: string;
  status: SafeBandStatus;
  batteryLevel: number;
  firmwareVersion: string;
  assignedUserId?: string;
  assignedUserName?: string;
  assignedUserPhone?: string;
  pairedAt?: string;
  lastHeartbeat: string;
  lastKnownLocation: string;
  vitals?: {
    heartRate: number;
    skinTemp: number;
    stepsToday: number;
  };
  features: {
    fallDetection: boolean;
    continuousHR: boolean;
    hapticStrength: string;
    silentPanicEnabled: boolean;
  };
}

export const MOCK_SAFEBANDS: SafeBandDevice[] = [
  {
    id: "SB-00892",
    serialNumber: "SN-SBN-99201-PRO",
    model: "SafeBand Pro",
    macAddress: "7A:B4:9C:12:34:56",
    status: "connected",
    batteryLevel: 88,
    firmwareVersion: "v2.4.1",
    assignedUserId: "usr-101",
    assignedUserName: "David McAnthony",
    assignedUserPhone: "+234 802 123 4567",
    pairedAt: "Jan 15, 2026",
    lastHeartbeat: "30 secs ago",
    lastKnownLocation: "Victoria Island, Lagos",
    vitals: {
      heartRate: 72,
      skinTemp: 36.6,
      stepsToday: 4820,
    },
    features: {
      fallDetection: true,
      continuousHR: true,
      hapticStrength: "High",
      silentPanicEnabled: true,
    },
  },
  {
    id: "SB-00412",
    serialNumber: "SN-SBN-88102-PRO",
    model: "SafeBand Pro",
    macAddress: "8C:F2:1A:44:88:90",
    status: "sos_triggered",
    batteryLevel: 78,
    firmwareVersion: "v2.4.1",
    assignedUserId: "usr-204",
    assignedUserName: "Amaka Okonkwo",
    assignedUserPhone: "+234 803 441 9920",
    pairedAt: "Mar 02, 2026",
    lastHeartbeat: "Just now",
    lastKnownLocation: "Lekki-Epe Expressway, Toll Plaza",
    vitals: {
      heartRate: 124,
      skinTemp: 37.1,
      stepsToday: 6210,
    },
    features: {
      fallDetection: true,
      continuousHR: true,
      hapticStrength: "Max",
      silentPanicEnabled: false,
    },
  },
  {
    id: "SB-00388",
    serialNumber: "SN-SBN-77401-STD",
    model: "SafeBand Standard",
    macAddress: "4D:11:3E:99:A1:02",
    status: "low_battery",
    batteryLevel: 14,
    firmwareVersion: "v2.3.8",
    assignedUserId: "usr-182",
    assignedUserName: "Emeka Nwachukwu",
    assignedUserPhone: "+234 812 555 7890",
    pairedAt: "Feb 18, 2026",
    lastHeartbeat: "12 mins ago",
    lastKnownLocation: "Broad Street, Lagos Island",
    vitals: {
      heartRate: 58,
      skinTemp: 35.8,
      stepsToday: 3100,
    },
    features: {
      fallDetection: false,
      continuousHR: true,
      hapticStrength: "Medium",
      silentPanicEnabled: true,
    },
  },
  {
    id: "SB-00301",
    serialNumber: "SN-SBN-66302-ENT",
    model: "SafeBand Enterprise",
    macAddress: "5E:99:8A:22:10:77",
    status: "connected",
    batteryLevel: 92,
    firmwareVersion: "v2.4.1",
    assignedUserId: "usr-095",
    assignedUserName: "Fatima Abubakar",
    assignedUserPhone: "+234 805 111 2233",
    pairedAt: "Nov 04, 2025",
    lastHeartbeat: "2 mins ago",
    lastKnownLocation: "Ikeja GRA, Lagos",
    vitals: {
      heartRate: 68,
      skinTemp: 36.5,
      stepsToday: 8940,
    },
    features: {
      fallDetection: true,
      continuousHR: true,
      hapticStrength: "High",
      silentPanicEnabled: true,
    },
  },
  {
    id: "SB-00714",
    serialNumber: "SN-SBN-91044-PRO",
    model: "SafeBand Pro",
    macAddress: "1B:2C:3D:4E:5F:6A",
    status: "connected",
    batteryLevel: 64,
    firmwareVersion: "v2.4.1",
    assignedUserId: "usr-405",
    assignedUserName: "Chukwuemeka Obi",
    assignedUserPhone: "+234 801 998 7766",
    pairedAt: "Dec 10, 2025",
    lastHeartbeat: "5 mins ago",
    lastKnownLocation: "Onikan, Lagos Island",
    vitals: {
      heartRate: 76,
      skinTemp: 36.7,
      stepsToday: 11200,
    },
    features: {
      fallDetection: true,
      continuousHR: true,
      hapticStrength: "High",
      silentPanicEnabled: true,
    },
  },
  {
    id: "SB-00955",
    serialNumber: "SN-SBN-99551-STD",
    model: "SafeBand Standard",
    macAddress: "AA:BB:CC:DD:EE:FF",
    status: "unpaired",
    batteryLevel: 95,
    firmwareVersion: "v2.4.1",
    lastHeartbeat: "In Stockroom Hub",
    lastKnownLocation: "SION Central Logistics Facility",
    features: {
      fallDetection: false,
      continuousHR: true,
      hapticStrength: "Normal",
      silentPanicEnabled: false,
    },
  },
];
