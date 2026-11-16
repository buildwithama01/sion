import { StatCard } from "@/components/common/StatCard";

export interface OverviewStatsProps {
  stats?: {
    totalReports: number;
    reportsTrend: string;
    activeEmergencies: number;
    emergenciesTrend: string;
    registeredUsers: number;
    usersTrend: string;
    activeAlerts: number;
    alertsTrend: string;
  };
}

const DEFAULT_STATS = {
  totalReports: 1_284,
  reportsTrend: "+18% vs last month",
  activeEmergencies: 7,
  emergenciesTrend: "+3 since yesterday",
  registeredUsers: 24_610,
  usersTrend: "+412 this week",
  activeAlerts: 12,
  alertsTrend: "2 critical",
};

export function OverviewStats({ stats = DEFAULT_STATS }: OverviewStatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <StatCard
        title="Total Reports"
        value={stats.totalReports.toLocaleString()}
        trend={{ value: stats.reportsTrend, direction: "up", label: "" }}
        accentColor="violet"
        highlighted
        href="/reports"
      />

      <StatCard
        title="Active Emergencies"
        value={stats.activeEmergencies}
        trend={{ value: stats.emergenciesTrend, direction: "up", label: "" }}
        accentColor="coral"
        href="/emergencies"
      />

      <StatCard
        title="Registered Users"
        value={stats.registeredUsers.toLocaleString()}
        trend={{ value: stats.usersTrend, direction: "up", label: "" }}
        accentColor="orange"
        href="/users"
      />

      <StatCard
        title="Active Alerts"
        value={stats.activeAlerts}
        trend={{ value: stats.alertsTrend, direction: "neutral", label: "" }}
        accentColor="green"
        href="/alerts"
      />
    </div>
  );
}

export default OverviewStats;
