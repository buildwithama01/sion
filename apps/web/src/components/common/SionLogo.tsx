import React from "react";

export interface SionLogoProps {
  size?: "sm" | "md" | "lg";
  variant?: "full" | "mark" | "text";
  showTagline?: boolean;
  className?: string;
  theme?: "light" | "dark";
}

export function SionLogo({
  size = "md",
  variant = "full",
  showTagline = true,
  className = "",
  theme = "dark",
}: SionLogoProps) {
  const isLight = theme === "light";
  const textColor = isLight ? "text-[#142B45]" : "text-white";
  const markBorder = isLight ? "border-[#51439A]" : "border-white";
  const dotColor = isLight ? "bg-[#51439A]" : "bg-white";
  const subtextColor = isLight ? "text-[#64748B]" : "text-white/70";

  const sizeClasses = {
    sm: {
      mark: "w-7 h-7",
      diamond: "w-5 h-5 border-[2px]",
      inner: "w-2.5 h-2.5",
      dot: "w-1 h-1",
      title: "text-lg tracking-[0.2em]",
      sub: "text-[9px]",
    },
    md: {
      mark: "w-10 h-10",
      diamond: "w-8 h-8 border-[2.5px]",
      inner: "w-3.5 h-3.5",
      dot: "w-1.5 h-1.5",
      title: "text-xl tracking-[0.25em]",
      sub: "text-[10px]",
    },
    lg: {
      mark: "w-14 h-14",
      diamond: "w-11 h-11 border-[3.5px]",
      inner: "w-5 h-5",
      dot: "w-2 h-2",
      title: "text-2xl tracking-[0.3em]",
      sub: "text-xs",
    },
  }[size];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {variant !== "text" && (
        <div className={`relative ${sizeClasses.mark} flex items-center justify-center shrink-0`}>
          {/* Outer Geometric Diamond Shield */}
          <div
            className={`${sizeClasses.diamond} ${markBorder} rotate-45 rounded-[4px] flex items-center justify-center shadow-sm`}
          >
            {/* Inner Accent Diamond Aperture */}
            <div className={`${sizeClasses.inner} bg-[#E83F5D] rounded-[2px]`} />
          </div>
          {/* Central Pupil Beacon Dot */}
          <div className={`absolute ${sizeClasses.dot} ${dotColor} rounded-full`} />
        </div>
      )}

      {variant !== "mark" && (
        <div className="flex flex-col">
          <span className={`font-sans font-bold leading-none ${sizeClasses.title} ${textColor}`}>
            SION
          </span>
          {showTagline && (
            <span
              className={`tracking-wider uppercase font-medium mt-1 ${sizeClasses.sub} ${subtextColor}`}
            >
              Admin Command
            </span>
          )}
        </div>
      )}
    </div>
  );
}

