"use client";

import React from "react";

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden select-none">
      {/* Minimal Pure Ambient Base */}
      <div className="absolute inset-0 bg-[#fafafa]" />

      {/* Subtle Airy Atmospheric Glows with Ultra Soft Blur */}
      <div className="absolute -top-[20%] -left-[10%] w-[70vw] h-[50vw] rounded-full bg-gradient-to-br from-sky-100/40 via-blue-50/20 to-transparent blur-[140px]" />
      <div className="absolute top-[25%] -right-[15%] w-[65vw] h-[50vw] rounded-full bg-gradient-to-bl from-blue-100/30 via-sky-50/20 to-transparent blur-[140px]" />
      <div className="absolute top-[65%] -left-[15%] w-[70vw] h-[50vw] rounded-full bg-gradient-to-tr from-sky-100/30 via-slate-100/40 to-transparent blur-[140px]" />

      {/* Subtle Micro-dot Grid Texture for Depth */}
      <div className="absolute inset-0 opacity-[0.25] bg-[radial-gradient(#d1d5db_1px,transparent_1px)] [background-size:32px_32px]" />
    </div>
  );
}

