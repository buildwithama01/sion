"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MdEmail, MdLock } from "react-icons/md";
import { Eye, EyeOff } from "lucide-react";
import { TextInput } from "@/components/forms/TextInput";
import { AppButton } from "@/components/common/AppButton";

export interface LoginFormProps {
  onSuccess?: () => void;
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      if (onSuccess) {
        onSuccess();
      } else {
        router.push("/dashboard");
      }
    }, 600);
  };

  return (
    <div className="lg:w-[50%] w-full flex flex-col justify-center px-4 sm:px-8 md:px-12 lg:px-14 py-6">
      <div className="max-w-md w-full mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="font-sans text-3xl font-bold text-[#142B45] tracking-tight">
            Admin Sign In
          </h2>
          <p className="text-sm text-[#64748B] mt-2 font-normal">
            Enter your authorized credentials to access the console
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email / Officer ID */}
          <TextInput
            id="admin-email"
            type="email"
            required
            label="Admin Email or Officer ID"
            placeholder="admin@sion.app"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            leftIcon={<MdEmail className="text-xl text-[#E83F5D]" />}
          />

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold text-[#142B45] uppercase tracking-wider"
              >
                Password
              </label>
              <Link
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  alert(
                    "Please contact the Chief Administrator or system security team to reset administrative credentials."
                  );
                }}
                className="text-xs font-medium text-[#E83F5D] hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <TextInput
              id="admin-password"
              type={showPassword ? "text" : "password"}
              required
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              leftIcon={<MdLock className="text-xl text-[#E83F5D]" />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-[#64748B] hover:text-[#142B45] transition-colors focus:outline-none cursor-pointer"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5 text-[#64748B]" />
                  ) : (
                    <Eye className="w-5 h-5 text-[#64748B]" />
                  )}
                </button>
              }
              hint="Authorized security session timeout: 12 hours of inactivity."
            />
          </div>

          {/* Remember Workstation Session */}
          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-[#CBD5E1] text-[#51439A] focus:ring-[#51439A] accent-[#51439A] cursor-pointer"
              />
              <span className="text-xs text-[#64748B] font-medium">
                Keep me authenticated on this workstation
              </span>
            </label>
          </div>

          {/* Submit Button */}
          <AppButton
            type="submit"
            variant="primary"
            size="lg"
            isLoading={isLoading}
            className="w-full mt-2"
          >
            Access Dashboard
          </AppButton>
        </form>

        {/* Security / Governance Footnote */}
        <div className="mt-10 text-center">
          <p className="text-xs text-[#64748B] leading-relaxed">
            By entering, you certify authorized personnel status under{" "}
            <span className="text-[#142B45] font-semibold">
              SION Security Policy & Data Governance
            </span>
            . Unauthorized access attempts are monitored and logged.
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginForm;

