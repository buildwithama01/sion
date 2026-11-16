"use client";

import { Check, ChevronDown } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export interface CustomSelectOption<T extends string | number> {
  label: string;
  value: T;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  description?: string;
}

export interface CustomDropdownProps<T extends string | number> {
  value: T;
  onChange: (value: T) => void;
  options: readonly CustomSelectOption<T>[];
  label?: string;
  placeholder?: string;
  icon?: React.ReactNode;
  className?: string;
  buttonClassName?: string;
  menuClassName?: string;
  size?: "sm" | "md";
  disabled?: boolean;
}

export function CustomDropdown<T extends string | number>({
  value,
  onChange,
  options,
  label,
  placeholder = "Select an option",
  icon,
  className = "",
  buttonClassName = "",
  menuClassName = "",
  size = "md",
  disabled = false,
}: CustomDropdownProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const [menuPosition, setMenuPosition] = useState<{
    top: number;
    left: number;
    width: number;
  } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (
        !containerRef.current?.contains(target) &&
        !menuRef.current?.contains(target)
      ) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const updateMenuPosition = () => {
      const trigger = containerRef.current?.querySelector("button");
      if (!trigger) return;

      const rect = trigger.getBoundingClientRect();
      const menuHeight = Math.min(260, options.length * 40 + 24);
      const spaceBelow = window.innerHeight - rect.bottom;
      const openAbove = spaceBelow < menuHeight + 12 && rect.top > spaceBelow;
      const width = Math.min(Math.max(rect.width, 180), window.innerWidth - 16);
      const left = Math.max(
        8,
        Math.min(rect.left, window.innerWidth - width - 8),
      );
      const top = openAbove
        ? Math.max(8, rect.top - menuHeight - 8)
        : Math.min(rect.bottom + 8, window.innerHeight - menuHeight - 8);

      setMenuPosition({ top, left, width });
    };

    updateMenuPosition();
    window.addEventListener("resize", updateMenuPosition);
    window.addEventListener("scroll", updateMenuPosition, true);
    return () => {
      window.removeEventListener("resize", updateMenuPosition);
      window.removeEventListener("scroll", updateMenuPosition, true);
    };
  }, [isOpen, options.length]);

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const selectedOption = options.find((opt) => opt.value === value);

  const sizeClasses =
    size === "sm"
      ? "py-1.5 px-3 text-xs rounded-xl"
      : "py-2.5 px-3.5 text-sm rounded-xl";

  return (
    <div
      ref={containerRef}
      className={`relative inline-block text-left font-urbanist ${className}`}
    >
      {label && (
        <label className="block text-xs font-semibold text-[#142B45] uppercase tracking-wider mb-1.5">
          {label}
        </label>
      )}

      {/* Trigger Button */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={`group flex items-center justify-between gap-2.5 bg-[#F7F9FC] border border-[#E2E8F0] font-medium text-[#142B45] shadow-none hover:border-[#51439A]/40 hover:bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#51439A]/15 focus:border-[#51439A] ${sizeClasses} ${
          isOpen ? "border-[#51439A] ring-2 ring-[#51439A]/15 bg-white" : ""
        } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"} ${buttonClassName}`}
      >
        <span className="flex items-center gap-2 truncate">
          {icon && (
            <span className="text-[#64748B] group-hover:text-[#51439A] transition-colors shrink-0">
              {icon}
            </span>
          )}
          {selectedOption?.icon && (
            <span className="shrink-0">{selectedOption.icon}</span>
          )}
          <span className="truncate">
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          {selectedOption?.badge && (
            <span className="ml-1">{selectedOption.badge}</span>
          )}
        </span>

        <ChevronDown
          className={`w-4 h-4 text-[#94A3B8] transition-transform duration-200 shrink-0 group-hover:text-[#51439A] ${
            isOpen ? "rotate-180 text-[#51439A]" : ""
          }`}
        />
      </button>

      {/* Popover Menu */}
      {isOpen &&
        menuPosition &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={menuRef}
            role="listbox"
            style={{
              position: "fixed",
              top: menuPosition.top,
              left: menuPosition.left,
              width: menuPosition.width,
              zIndex: 1000,
            }}
            className={`max-w-[280px] rounded-2xl bg-white border border-[#E2E8F0] shadow-lg py-1.5 overflow-hidden animate-in fade-in zoom-in-95 duration-100 font-urbanist ${menuClassName}`}
          >
            <div className="dashboard-scrollbar max-h-60 overflow-y-auto p-1 space-y-0.5">
              {options.map((option) => {
                const isSelected = option.value === value;
                return (
                  <button
                    key={String(option.value)}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onChange(option.value);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-2.5 px-3 py-2 text-xs sm:text-sm rounded-xl text-left font-medium transition-colors ${
                      isSelected
                        ? "bg-[#51439A]/10 text-[#51439A] font-semibold"
                        : "text-[#142B45] hover:bg-[#F7F9FC]"
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      {option.icon && (
                        <span className="shrink-0 text-[#64748B]">
                          {option.icon}
                        </span>
                      )}
                      <div>
                        <p className="truncate">{option.label}</p>
                        {option.description && (
                          <p className="text-[10px] text-[#64748B] font-normal truncate">
                            {option.description}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {option.badge}
                      {isSelected && (
                        <Check className="w-3.5 h-3.5 text-[#51439A]" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}

export default CustomDropdown;
