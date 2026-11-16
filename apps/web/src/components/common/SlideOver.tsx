"use client";

import { X } from "lucide-react";
import React, { useEffect } from "react";

export interface SlideOverProps {
  isOpen?: boolean;
  open?: boolean; // Support both isOpen and open
  onClose: () => void;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  width?: "sm" | "md" | "lg" | "xl";
  side?: "left" | "right";
  inset?: boolean;
}

export function SlideOver({
  isOpen,
  open,
  onClose,
  title,
  subtitle,
  children,
  width = "lg",
  side = "right",
  inset = true, // Default to true so all panels have space around like the reference image
}: SlideOverProps) {
  const visible = open !== undefined ? open : (isOpen ?? false);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && visible) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [visible, onClose]);

  // Prevent body scrolling when open
  useEffect(() => {
    if (visible) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [visible]);

  if (!visible) return null;

  const widthClasses = {
    sm: "sm:max-w-md",
    md: "sm:max-w-lg",
    lg: "sm:max-w-2xl",
    xl: "sm:max-w-3xl",
  }[width];

  // Floating overlay with space around (top-3, bottom-3, right-3)
  const positionClasses =
    side === "left"
      ? "inset-y-3 left-3 sm:inset-y-4 sm:left-4"
      : "inset-y-3 right-3 sm:inset-y-4 sm:right-4";

  const animationClass =
    side === "left" ? "animate-slide-in-left" : "animate-slide-in-right";

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#142B45]/40 backdrop-blur-xs transition-opacity duration-300 ease-out"
        aria-hidden="true"
      />

      {/* Floating Panel Container with space around */}
      <div
        className={`fixed ${positionClasses} z-50 flex w-[calc(100vw-1.5rem)] sm:w-[calc(100vw-2rem)] lg:w-1/2 ${widthClasses} max-w-full lg:max-w-none`}
      >
        <div
          className={`flex h-full w-full transform flex-col overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-2xl transition-transform duration-300 ease-out ${animationClass}`}
        >
          {/* Top Bar matching reference image */}
          <div className="px-6 py-4 flex items-center justify-between bg-white shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              {title &&
                (typeof title === "string" ? (
                  <h2 className="text-base font-bold text-[#142B45] font-sans truncate">
                    {title}
                  </h2>
                ) : (
                  title
                ))}
              {subtitle && (
                <span className="text-xs text-[#64748B] truncate hidden sm:inline">
                  {subtitle}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center text-[#64748B] hover:text-[#142B45] transition-all cursor-pointer focus:outline-none"
                aria-label="Close panel"
              >
                <X className="w-8 h-8" />
              </button>
            </div>
          </div>

          {/* Scrollable Content Body */}
          <div className="dashboard-scrollbar flex-1 overflow-y-auto">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SlideOver;
