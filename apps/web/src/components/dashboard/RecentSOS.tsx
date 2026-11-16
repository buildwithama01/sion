import { StatusBadge } from "@/components/common/StatusBadge";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

export interface SOSEventData {
  id: string;
  userId: string;
  userName: string;
  location: string;
  timeAgo: string;
  status: "active" | "contained" | "resolved";
  triggerType: "manual" | "auto" | "fall";
}

const MOCK_SOS: SOSEventData[] = [
  {
    id: "sos-1",
    userId: "usr-204",
    userName: "Amaka Okonkwo",
    location: "Lekki-Epe Expressway, Lekki",
    timeAgo: "2m ago",
    status: "active",
    triggerType: "manual",
  },
  {
    id: "sos-2",
    userId: "usr-182",
    userName: "Emeka Nwachukwu",
    location: "Broad Street, Lagos Island",
    timeAgo: "15m ago",
    status: "active",
    triggerType: "auto",
  },
  {
    id: "sos-3",
    userId: "usr-095",
    userName: "Fatima Abubakar",
    location: "Airport Road, Ikeja",
    timeAgo: "1h ago",
    status: "contained",
    triggerType: "fall",
  },
];

const TRIGGER_LABELS: Record<SOSEventData["triggerType"], string> = {
  manual: "Manual SOS",
  auto: "Abnormal HR",
  fall: "Fall Detected",
};

export interface RecentSOSProps {
  events?: SOSEventData[];
}

export function RecentSOS({ events = MOCK_SOS }: RecentSOSProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 ">
        <div>
          <h2 className="text-base font-bold text-[#142B45] font-sans">
            SOS / Emergency Events
          </h2>
        </div>
        <Link
          href="/emergencies"
          className="text-xs font-semibold text-[#51439A] hover:underline flex items-center gap-1"
        >
          View all <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Rows */}
      <ul>
        {events.map((sos) => (
          <li key={sos.id}>
            <Link
              href={`/emergencies?selected=${encodeURIComponent(sos.id)}`}
              className="group grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 px-5 py-3.5 font-urbanist transition-colors hover:bg-[#F7F9FC]"
            >
              <span className="truncate font-sans text-sm font-bold text-[#142B45]">
                {sos.userName}
              </span>
              <span className="text-center text-xs font-medium text-[#E83F5D]">
                {TRIGGER_LABELS[sos.triggerType]}
              </span>
              <div className="justify-self-end">
                <StatusBadge variant={sos.status} />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RecentSOS;
