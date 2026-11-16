export interface CitizenEmergencyContactEntry {
  id: string;
  contactName: string;
  contactPhone: string;
  relationship: string;
  isPrimary: boolean;
  citizenId: string;
  citizenName: string;
  citizenPhone: string;
  citizenSafeBandId?: string;
  authorizationTier: "Full Emergency Access" | "Medical Only" | "Escalation Only";
  verifiedStatus: "verified" | "pending";
  lastVerifiedDate: string;
}

export const MOCK_EMERGENCY_CONTACTS: CitizenEmergencyContactEntry[] = [
  {
    id: "ec-101",
    contactName: "Sarah McAnthony",
    contactPhone: "+234 802 123 4567",
    relationship: "Family (Spouse)",
    isPrimary: true,
    citizenId: "usr-101",
    citizenName: "David McAnthony",
    citizenPhone: "+234 802 123 4567",
    citizenSafeBandId: "SB-00892",
    authorizationTier: "Full Emergency Access",
    verifiedStatus: "verified",
    lastVerifiedDate: "Oct 20, 2026",
  },
  {
    id: "ec-102",
    contactName: "Dr. Tunde Adeleke",
    contactPhone: "+234 813 987 6543",
    relationship: "Physician / Medical",
    isPrimary: false,
    citizenId: "usr-101",
    citizenName: "David McAnthony",
    citizenPhone: "+234 802 123 4567",
    citizenSafeBandId: "SB-00892",
    authorizationTier: "Medical Only",
    verifiedStatus: "verified",
    lastVerifiedDate: "Nov 02, 2026",
  },
  {
    id: "ec-103",
    contactName: "Jude Okonjo",
    contactPhone: "+234 805 555 1212",
    relationship: "Neighbor / Estate Lead",
    isPrimary: false,
    citizenId: "usr-101",
    citizenName: "David McAnthony",
    citizenPhone: "+234 802 123 4567",
    citizenSafeBandId: "SB-00892",
    authorizationTier: "Escalation Only",
    verifiedStatus: "verified",
    lastVerifiedDate: "Sep 15, 2026",
  },
  {
    id: "ec-201",
    contactName: "Dr. Okey Okonkwo",
    contactPhone: "+234 802 123 4567",
    relationship: "Family (Spouse)",
    isPrimary: true,
    citizenId: "usr-204",
    citizenName: "Amaka Okonkwo",
    citizenPhone: "+234 803 441 9920",
    citizenSafeBandId: "SB-00412",
    authorizationTier: "Full Emergency Access",
    verifiedStatus: "verified",
    lastVerifiedDate: "Nov 12, 2026",
  },
  {
    id: "ec-202",
    contactName: "Lekki Estate Security Lead",
    contactPhone: "+234 809 988 7766",
    relationship: "Community Marshall",
    isPrimary: false,
    citizenId: "usr-204",
    citizenName: "Amaka Okonkwo",
    citizenPhone: "+234 803 441 9920",
    citizenSafeBandId: "SB-00412",
    authorizationTier: "Full Emergency Access",
    verifiedStatus: "verified",
    lastVerifiedDate: "Oct 10, 2026",
  },
  {
    id: "ec-301",
    contactName: "Chinyere Nwachukwu",
    contactPhone: "+234 813 987 6543",
    relationship: "Family (Sister)",
    isPrimary: true,
    citizenId: "usr-182",
    citizenName: "Emeka Nwachukwu",
    citizenPhone: "+234 812 555 7890",
    citizenSafeBandId: "SB-00388",
    authorizationTier: "Full Emergency Access",
    verifiedStatus: "verified",
    lastVerifiedDate: "Nov 01, 2026",
  },
  {
    id: "ec-401",
    contactName: "Ibrahim Abubakar",
    contactPhone: "+234 803 777 8899",
    relationship: "Family (Father)",
    isPrimary: true,
    citizenId: "usr-095",
    citizenName: "Fatima Abubakar",
    citizenPhone: "+234 805 111 2233",
    citizenSafeBandId: "SB-00301",
    authorizationTier: "Full Emergency Access",
    verifiedStatus: "verified",
    lastVerifiedDate: "Nov 04, 2025",
  },
  {
    id: "ec-501",
    contactName: "Bolanle Oshodi",
    contactPhone: "+234 802 888 3344",
    relationship: "Family (Spouse)",
    isPrimary: true,
    citizenId: "usr-310",
    citizenName: "David Oshodi",
    citizenPhone: "+234 809 332 1100",
    authorizationTier: "Full Emergency Access",
    verifiedStatus: "pending",
    lastVerifiedDate: "Apr 22, 2026",
  },
];

