"use client";

import React, { forwardRef } from "react";

export interface TextInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerClassName?: string;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  (
    {
      label,
      error,
      hint,
      leftIcon,
      rightIcon,
      id,
      className = "",
      containerClassName = "",
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <div className={`w-full ${containerClassName}`}>
        {label && (
          <label
            htmlFor={id}
            className="block text-xs font-semibold text-[#142B45] uppercase tracking-wider mb-2"
          >
            {label}
          </label>
        )}

        <div className="relative flex items-center">
          {leftIcon && (
            <div className="absolute left-4 pointer-events-none text-[#E83F5D] flex items-center justify-center">
              {leftIcon}
            </div>
          )}

          <input
            ref={ref}
            id={id}
            disabled={disabled}
            className={`w-full bg-[#F7F9FC] text-[#142B45] placeholder-[#94A3B8] text-sm rounded-2xl py-3.5 transition-all font-urbanist focus:outline-none ${
              leftIcon ? "pl-12" : "pl-4"
            } ${rightIcon ? "pr-12" : "pr-4"} ${
              error
                ? "border-[#E83F5D] focus:border-[#E83F5D] focus:ring-2 focus:ring-[#E83F5D]/15"
                : "border-[#E2E8F0] focus:border-[#51439A] focus:ring-2 focus:ring-[#51439A]/15"
            } ${disabled ? "opacity-60 cursor-not-allowed bg-[#F1F5F9]" : ""} ${className}`}
            {...props}
          />

          {rightIcon && (
            <div className="absolute right-4 flex items-center justify-center">
              {rightIcon}
            </div>
          )}
        </div>

        {error ? (
          <p className="text-xs text-[#E83F5D] mt-1.5 font-medium">{error}</p>
        ) : hint ? (
          <p className="text-[11px] text-[#64748B] mt-1.5">{hint}</p>
        ) : null}
      </div>
    );
  }
);

TextInput.displayName = "TextInput";

export default TextInput;
