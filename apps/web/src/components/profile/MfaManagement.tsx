"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  Smartphone,
  Key,
  QrCode,
  Copy,
  Check,
  RefreshCw,
  Download,
  AlertTriangle,
  Info,
  Lock,
} from "lucide-react";
import { AdminProfile } from "@/types/profile";
import AppButton from "@/components/common/AppButton";

interface MfaManagementProps {
  profile: AdminProfile;
}

export function MfaManagement({ profile }: MfaManagementProps) {
  const [showQrModal, setShowQrModal] = useState(false);
  const [showBackupCodes, setShowBackupCodes] = useState(false);
  const [backupCodes, setBackupCodes] = useState(profile.backupCodes);
  const [copiedKey, setCopiedKey] = useState(false);
  const [copiedCodes, setCopiedCodes] = useState(false);
  const [totpCode, setTotpCode] = useState("");
  const [verifySuccess, setVerifySuccess] = useState(false);

  const secretKey = "SION-7X9B-4K2M-W8Q1-CMD";

  const handleCopyKey = () => {
    navigator.clipboard.writeText(secretKey);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const handleCopyCodes = () => {
    navigator.clipboard.writeText(backupCodes.join("\n"));
    setCopiedCodes(true);
    setTimeout(() => setCopiedCodes(false), 2000);
  };

  const handleDownloadCodes = () => {
    const content = `SION EMERGENCY BACKUP CODES\nStaff ID: ${profile.id}\nGenerated: ${new Date().toLocaleDateString()}\n\nEach code can only be used once:\n${backupCodes.join("\n")}\n\nStore these safely.`;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sion-backup-codes-${profile.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleRegenerateCodes = () => {
    const newCodes = Array.from({ length: 8 }, () =>
      Math.random().toString(36).substring(2, 6).toUpperCase() + "-" +
      Math.random().toString(36).substring(2, 6).toUpperCase()
    );
    setBackupCodes(newCodes);
  };

  const handleVerifyTotp = (e: React.FormEvent) => {
    e.preventDefault();
    if (totpCode.length === 6) {
      setVerifySuccess(true);
      setTimeout(() => {
        setVerifySuccess(false);
        setShowQrModal(false);
        setTotpCode("");
      }, 1500);
    }
  };

  return (
    <div className="space-y-6">

      {/* Main MFA Method: Authenticator App */}
      <div className="rounded-3xl bg-white  p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
          <div className="flex items-start gap-3.5">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-[#142B45]">
                  Authenticator Application (TOTP)
                </h3>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200"> Primary
                </span>
              </div>
              <p className="text-xs text-[#64748B] mt-0.5">
                Use Google Authenticator, 1Password, Authy, or Microsoft Authenticator to generate time-based verification tokens.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <AppButton
              variant="outline"
              size="sm"
              leftIcon={<QrCode className="w-4 h-4" />}
              onClick={() => setShowQrModal(true)}
            >
              Reconfigure App
            </AppButton>
          </div>
        </div>

        <div className="pt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#64748B]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Last verified: <strong className="text-[#142B45]">{profile.twoFactorLastVerified}</strong></span>
          </div>
          <div className="text-[11px] bg-[#F7F9FC] px-3 py-1 rounded-xl ">
            Algorithm: <span className="font-urbanist text-[#51439A]">SHA-1 (6 digits / 30s)</span>
          </div>
        </div>
      </div>

      {/* Backup Recovery Codes */}
      <div className="rounded-3xl bg-white  p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
          <div className="flex items-start gap-3.5">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-[#142B45]">
                  Emergency Recovery Backup Codes
                </h3>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                  {backupCodes.length} Unused Codes Available
                </span>
              </div>
              <p className="text-xs text-[#64748B] mt-0.5">
                One-time recovery codes to access your account if you lose your mobile device or authenticator app.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <AppButton
              variant="outline"
              size="sm"
              onClick={() => setShowBackupCodes(!showBackupCodes)}
            >
              {showBackupCodes ? "Hide Codes" : "View Backup Codes"}
            </AppButton>
          </div>
        </div>

        {showBackupCodes && (
          <div className="pt-5 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#F7F9FC] p-4 rounded-2xl ">
              {backupCodes.map((code, idx) => (
                <div
                  key={idx}
                  className="bg-white  rounded-xl px-3 py-2 text-center font-urbanist text-xs font-semibold text-[#142B45] shadow-xs"
                >
                  {code}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <p className="text-[11px] text-[#64748B] flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-[#51439A]" />
                Each code can be used exactly once. Store them in a secure password vault.
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyCodes}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl  bg-white text-xs font-medium text-[#142B45] hover:bg-[#F8FAFC] transition-colors"
                >
                  {copiedCodes ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[#64748B]" />
                  )}
                  {copiedCodes ? "Copied" : "Copy All"}
                </button>

                <button
                  type="button"
                  onClick={handleDownloadCodes}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl  bg-white text-xs font-medium text-[#142B45] hover:bg-[#F8FAFC] transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-[#64748B]" />
                  Download .txt
                </button>

                <button
                  type="button"
                  onClick={handleRegenerateCodes}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl  bg-white text-xs font-medium text-[#E83F5D] hover:bg-rose-50 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Regenerate
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* QR Code Setup Modal */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-3xl bg-white  p-6 shadow-2xl space-y-5 animate-scale-in">
            <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-violet-100 flex items-center justify-center text-[#51439A]">
                  <QrCode className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-[#142B45]">
                  Configure Authenticator App
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowQrModal(false)}
                className="w-8 h-8 rounded-xl text-[#64748B] hover:bg-[#F1F5F9] flex items-center justify-center text-sm font-semibold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <p className="text-xs text-[#64748B] leading-relaxed">
                Scan the QR code below with your authenticator app (Google Authenticator, Microsoft Authenticator, etc.) or enter the secret key manually.
              </p>

              {/* Simulated QR Code Canvas */}
              <div className="flex flex-col items-center justify-center p-6 bg-[#F7F9FC] rounded-2xl ">
                <div className="w-44 h-44 bg-white p-3 rounded-2xl border border-[#E2E8F0] flex flex-col items-center justify-center relative group">
                  <div className="w-full h-full bg-slate-900 rounded-lg p-2 grid grid-cols-6 gap-1">
                    {Array.from({ length: 36 }).map((_, i) => (
                      <div
                        key={i}
                        className={`rounded-xs ${
                          (i % 2 === 0 && i % 3 === 0) || i % 7 === 0 || i === 0 || i === 5 || i === 30 || i === 35
                            ? "bg-white"
                            : "bg-slate-800"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-xl bg-[#51439A] text-white flex items-center justify-center font-bold text-xs shadow-md">
                      SION
                    </div>
                  </div>
                </div>
                <p className="text-[11px] text-[#64748B] mt-3 font-medium">
                  Account: <span className="text-[#142B45]">{profile.email}</span>
                </p>
              </div>

              {/* Secret Key with copy */}
              <div>
                <label className="block text-[11px] font-semibold text-[#64748B] uppercase tracking-wider mb-1.5">
                  Secret Key (Manual Entry)
                </label>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-[#F7F9FC] border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs font-urbanist text-[#51439A] font-semibold">
                    {secretKey}
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyKey}
                    className="p-2 rounded-xl border border-[#E2E8F0] hover:bg-[#F1F5F9] text-[#142B45] transition-colors"
                    title="Copy Secret Key"
                  >
                    {copiedKey ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4 text-[#64748B]" />
                    )}
                  </button>
                </div>
              </div>

              {/* 6-digit confirmation test */}
              <form onSubmit={handleVerifyTotp} className="space-y-3 pt-2">
                <label className="block text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">
                  Enter 6-digit Code to Confirm
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="000000"
                    value={totpCode}
                    onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, ""))}
                    className="flex-1 bg-[#F7F9FC] border border-[#E2E8F0] rounded-xl px-4 py-2.5 text-center font-urbanist text-base tracking-widest text-[#142B45] focus:outline-none focus:border-[#51439A]"
                    required
                  />
                  <AppButton
                    type="submit"
                    variant="primary"
                    disabled={totpCode.length !== 6}
                  >
                    {verifySuccess ? "Verified!" : "Confirm"}
                  </AppButton>
                </div>
                {verifySuccess && (
                  <p className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> Authenticator successfully paired.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

