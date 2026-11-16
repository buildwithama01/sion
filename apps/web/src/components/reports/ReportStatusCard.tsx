import React from "react";

export interface ReportStatusCardProps {
  title: string;
  value: string | number;
  label?: React.ReactNode;
  icon?: React.ReactNode;
  color: string;
  backgroundColor?: string;
}

export function ReportStatusCard({
  title,
  value,
  label,
  icon,
  color,
  backgroundColor
}: ReportStatusCardProps) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-white p-4 border border-[#E2E8F0]/60">
      <div>
        <p className="text-sm font-semibold text-[#64748B]">{title}</p>
        <p className="mt-1 text-3xl font-bold" style={{ color }}>
          {value}
        </p>
      </div>
      {icon ? (
        <div
          className="flex items-center justify-center w-9 h-9 rounded-xl"
          style={{
            backgroundColor: backgroundColor,
            color: color,
          }}
        >
          {icon}
        </div>
      ) : label ? (
        typeof label === "string" ? (
          <span className="font-urbanist text-sm font-bold" style={{ color }}>
            {label}
          </span>
        ) : (
          label
        )
      ) : null}
    </div>
  );
}

export default ReportStatusCard;
