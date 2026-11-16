"use client";

import React from "react";

export interface AppButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children: React.ReactNode;
}

export function AppButton({
  variant = "primary",
  size = "md",
  isLoading = false,
  loading = false,
  leftIcon,
  rightIcon,
  children,
  className = "",
  disabled,
  ...props
}: AppButtonProps) {
  const pending = isLoading || loading;
  const variantStyles = {
    primary:
      "bg-[#51439A] hover:bg-[#433587] text-white shadow-[0_8px_20px_-4px_rgba(81,67,154,0.35)] active:scale-[0.99]",
    secondary:
      "bg-[#F7F9FC] hover:bg-[#EBF0F7] text-[#142B45] border border-[#E2E8F0]",
    outline:
      "bg-transparent hover:bg-[#51439A]/5 text-[#51439A] border border-[#51439A]/30",
    danger:
      "bg-[#E83F5D] hover:bg-[#D53250] text-white shadow-[0_8px_20px_-4px_rgba(232,63,93,0.35)]",
    ghost: "bg-transparent hover:bg-[#F1F5F9] text-[#64748B]",
  }[variant];

  const sizeStyles = {
    sm: "py-2 px-3.5 text-xs rounded-xl",
    md: "py-3 px-5 text-sm rounded-2xl",
    lg: "py-3.5 px-6 text-sm font-semibold rounded-2xl",
  }[size];

  return (
    <button
      disabled={disabled || pending}
      className={`inline-flex items-center justify-center font-medium transition-all cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed select-none ${variantStyles} ${sizeStyles} ${className}`}
      {...props}
    >
      {pending ? (
        <>
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <span>Processing...</span>
        </>
      ) : (
        <>
          {leftIcon && <span className="mr-2 inline-flex">{leftIcon}</span>}
          {children}
          {rightIcon && <span className="ml-2 inline-flex">{rightIcon}</span>}
        </>
      )}
    </button>
  );
}

export default AppButton;
