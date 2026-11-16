import React from "react";

interface DayBar {
  day: string;
  reports: number;
  resolved: number;
}

const MOCK_DATA: DayBar[] = [
  { day: "Sun", reports: 18, resolved: 12 },
  { day: "Mon", reports: 42, resolved: 30 },
  { day: "Tue", reports: 65, resolved: 50 },
  { day: "Wed", reports: 38, resolved: 28 },
  { day: "Thu", reports: 55, resolved: 40 },
  { day: "Fri", reports: 30, resolved: 24 },
  { day: "Sat", reports: 22, resolved: 16 },
];

export interface ReportActivityChartProps {
  data?: DayBar[];
}

export function ReportActivityChart({ data = MOCK_DATA }: ReportActivityChartProps) {
  const maxVal = Math.max(...data.map((d) => d.reports));

  return (
    <div className="bg-white rounded-2xl p-5">
      {/* Title */}
      <div className="mb-5">
        <h2 className="text-base font-bold text-[#142B45] font-sans">
          Report Activity
        </h2>
        <p className="text-xs text-[#64748B] mt-0.5">7-day submission & resolution trends</p>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mb-5">
        <span className="flex items-center gap-1.5 text-xs text-[#64748B]">
          <span className="w-3 h-3 rounded bg-[#51439A] inline-block" />
          Submitted
        </span>
        <span className="flex items-center gap-1.5 text-xs text-[#64748B]">
          <span className="w-3 h-3 rounded bg-[#E83F5D]/30 inline-block" />
          Resolved
        </span>
      </div>

      {/* Bars */}
      <div className="flex items-end gap-2 h-32">
        {data.map((d) => {
          const submittedH = maxVal > 0 ? (d.reports / maxVal) * 100 : 0;
          const resolvedH  = maxVal > 0 ? (d.resolved / maxVal)  * 100 : 0;
          const isHighest  = d.reports === maxVal;

          return (
            <div key={d.day} className="flex-1 flex flex-col items-center gap-1 group">
              {/* Value tooltip on highest */}
              {isHighest && (
                <span className="text-[10px] font-bold text-[#51439A]">
                  {d.reports}
                </span>
              )}
              {/* Bar pair */}
              <div className="w-full flex items-end gap-0.5" style={{ height: "100px" }}>
                {/* Submitted bar */}
                <div
                  className="flex-1 rounded-t-md transition-all"
                  style={{
                    height: `${submittedH}%`,
                    background: isHighest
                      ? "#51439A"
                      : "repeating-linear-gradient(45deg, #E2E8F0 0px, #E2E8F0 4px, transparent 4px, transparent 8px)",
                    backgroundColor: isHighest ? "#51439A" : undefined,
                  }}
                />
                {/* Resolved bar */}
                <div
                  className="flex-1 rounded-t-md bg-[#51439A]/20 transition-all"
                  style={{ height: `${resolvedH}%` }}
                />
              </div>
              {/* Day label */}
              <span className="text-[11px] text-[#94A3B8] font-medium">{d.day}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ReportActivityChart;

