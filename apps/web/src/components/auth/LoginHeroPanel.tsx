"use client";

import React from "react";
import { SionLogo } from "@/components/common/SionLogo";


export function LoginHeroPanel() {

  return (
    <div className="lg:w-[50%] w-full rounded-[28px] bg-gradient-to-br from-[#51439A] via-[#433587] to-[#2E2368] p-8 sm:p-10 md:p-12 flex flex-col justify-between text-white relative overflow-hidden min-h-[460px] lg:min-h-auto shadow-inner">
      {/* Subtle Ambient Orbs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#E83F5D]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -right-20 w-80 h-80 bg-[#F0783C]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-2xl pointer-events-none" />

      {/* Top: Brand Mark & Identity */}
      <div className="relative z-10">
        <SionLogo size="md" theme="dark" />
      </div>

      {/* Middle: Headline & Mission Statement */}
      <div className="relative z-10 my-auto py-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-xs font-medium text-white/95 mb-6 border border-white/20">
          <span>Command & Operations</span>
        </div>

        <h1 className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] text-white">
          Emergency Response & Incident Control
        </h1>

        <p className="mt-4 text-white/80 text-sm sm:text-base font-normal max-w-md leading-relaxed">
          Coordinate real-time emergency signals, review field incident reports, dispatch alerts, and oversee connected SafeBand wearers.
        </p>
      </div>
    </div>
  );
}

export default LoginHeroPanel;
