import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export interface StatCardProps {
  title: string;
  value: string | number;
  trend?: {
    value: string;
    direction: "up" | "down" | "neutral";
    label?: string;
  };
  accentColor?: "violet" | "coral" | "orange" | "green";
  href?: string;
  highlighted?: boolean;
}

const ACCENT = {
  violet: {
    icon: "text-[#51439A]",
    iconBg: "bg-[#51439A]/10",
    link: "text-[#51439A]",
    highlighted: "bg-[#51439A] text-white",
    trendBg: "bg-white/20",
  },
  coral: {
    icon: "text-[#E83F5D]",
    iconBg: "bg-[#E83F5D]/10",
    link: "text-[#E83F5D]",
    highlighted: "bg-[#E83F5D] text-white",
    trendBg: "bg-white/20",
  },
  orange: {
    icon: "text-[#F0783C]",
    iconBg: "bg-[#F0783C]/10",
    link: "text-[#F0783C]",
    highlighted: "bg-[#F0783C] text-white",
    trendBg: "bg-white/20",
  },
  green: {
    icon: "text-green-600",
    iconBg: "bg-green-50",
    link: "text-green-600",
    highlighted: "bg-green-600 text-white",
    trendBg: "bg-white/20",
  },
};

export function StatCard({
  title,
  value,
  trend,
  accentColor = "violet",
  href,
  highlighted = false,
}: StatCardProps) {
  const accent = ACCENT[accentColor];

  const trendColor =
    trend?.direction === "up"
      ? highlighted
        ? "text-white/90"
        : "text-green-600"
      : trend?.direction === "down"
        ? highlighted
          ? "text-white/90"
          : "text-[#E83F5D]"
        : highlighted
          ? "text-white/70"
          : "text-[#64748B]";

  const card = (
    <div
      className={`relative flex flex-col gap-5 rounded-2xl p-5 ${
        highlighted
          ? `${accent.highlighted} border-transparent`
          : "border-[#E2E8F0] bg-white"
      }`}
    >
      {/* Title identifies the metric; arrow opens its detail page. */}
      <div className="flex items-center justify-between gap-3">
        <p
          className={`text-base font-bold ${highlighted ? "text-white" : "text-[#142B45]"}`}
        >
          {title}
        </p>
        {href && (
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border bg-transparent ${
              highlighted
                ? "border-white/60 text-white"
                : "border-[#94A3B8] text-[#64748B]"
            }`}
          >
            <ArrowUpRight className="h-5 w-5" />
          </span>
        )}
      </div>

      {/* Metric value */}
      <div>
        <p
          className={`text-3xl font-bold font-urbanist tracking-tight ${
            highlighted ? "text-white" : "text-[#142B45]"
          }`}
        >
          {value}
        </p>
      </div>

      {/* Trend Chip */}
      {trend && (
        <div
          className={`w-fit text-sm font-urbanist font-semibold ${trendColor}`}
        >
          <span>{trend.value}</span>
          {trend.label && (
            <span
              className={`font-normal ${
                highlighted ? "text-white/70" : "text-[#94A3B8]"
              }`}
            >
              {trend.label}
            </span>
          )}
        </div>
      )}
    </div>
  );

  if (href) {
    return <Link href={href}>{card}</Link>;
  }

  return card;
}

export default StatCard;
