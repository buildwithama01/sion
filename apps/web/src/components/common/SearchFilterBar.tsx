"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import React from "react";
import { CustomDropdown } from "./CustomDropdown";

export interface SearchFilterOption<Value extends string> {
  label: string;
  value: Value;
  activeClassName?: string;
  icon?: React.ReactNode;
}

export interface SearchFilterBarProps<Value extends string> {
  search: string;
  onSearchChange: (value: string) => void;
  filter: Value;
  onFilterChange: (value: Value) => void;
  options: readonly SearchFilterOption<Value>[];
  placeholder: string;
}

export function SearchFilterBar<Value extends string>({
  search,
  onSearchChange,
  filter,
  onFilterChange,
  options,
  placeholder,
}: SearchFilterBarProps<Value>) {
  // Convert options to CustomDropdown compatible options
  const dropdownOptions = options.map((opt) => ({
    label: opt.label,
    value: opt.value,
    icon: opt.icon,
  }));

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      {/* Search Input */}
      <div className="relative max-w-sm flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={placeholder}
          className="w-full rounded-xl border border-border bg-white py-2.5 pl-9 pr-8 text-sm text-primary-text placeholder-[#94A3B8] transition-all focus:border-brand-violet focus:outline-none focus:ring-2 focus:ring-brand-violet/10"
        />
        {search ? (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => onSearchChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-primary-text"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        ) : null}
      </div>

      {/* Mobile View: Custom Dropdown */}
      <div className="flex sm:hidden items-center gap-2">
        <CustomDropdown
          value={filter}
          onChange={(val) => onFilterChange(val as Value)}
          options={dropdownOptions}
          icon={<SlidersHorizontal className="h-4 w-4" />}
          buttonClassName="w-full justify-between"
          menuClassName="w-full min-w-[220px]"
        />
      </div>

      {/* Desktop / Tablet View: Filter Pills Bar */}
      <div className="hidden sm:flex flex-wrap items-center gap-2">
        <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#94A3B8]" />
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={filter === option.value}
            onClick={() => onFilterChange(option.value)}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
              filter === option.value
                ? (option.activeClassName ?? "bg-brand-violet text-white")
                : "border border-border bg-white text-secondary-text hover:bg-background"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchFilterBar;
