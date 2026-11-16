"use client";

import { LoginForm } from "@/components/auth/LoginForm";
import { LoginHeroPanel } from "@/components/auth/LoginHeroPanel";

export default function LoginPage() {
  return (
    <div className="min-h-screen w-full bg-[#EBF0F7] flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Outer Card Shell with 36px radius & subtle shadow */}
      <div className="w-full max-w-[1200px] min-h-[700px] bg-white rounded-[36px] shadow-[0_20px_60px_-15px_rgba(20,43,69,0.12)] p-4 sm:p-5 md:p-6 flex flex-col lg:flex-row gap-6 md:gap-10">
        {/* Left Hero Canvas */}
        <LoginHeroPanel />

        {/* Right Form Component */}
        <LoginForm />
      </div>
    </div>
  );
}
