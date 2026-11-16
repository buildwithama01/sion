"use client";

import { AlertForm } from "@/components/alerts/AlertForm";
import { useComingSoon } from "@/components/common/Modal";
import type { AlertData } from "@/types/alert";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CreateAlertPage() {
  const router = useRouter();
  const showComingSoon = useComingSoon();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCreate = (data: Partial<AlertData>) => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      showComingSoon(
        data.status === "active"
          ? "Safety alert publishing and dispatch are coming soon."
          : "Saving alert drafts is coming soon.",
      );
      router.push("/alerts");
    }, 600);
  };

  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      {/* Top Header */}

      <div>
        <h1 className="text-2xl font-bold text-[#142B45] font-sans">
          Create & Broadcast Public Alert
        </h1>
        <p className="text-sm text-[#64748B] mt-1">
          Compose emergency directives, select multi-channel distribution, and
          preview the mobile citizen display.
        </p>
      </div>

      {/* Main Alert Authoring Form with Live Preview */}
      <AlertForm
        onSubmit={handleCreate}
        isLoading={isSubmitting}
        mode="create"
      />
    </div>
  );
}
