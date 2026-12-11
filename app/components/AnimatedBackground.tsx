"use client";

import React from "react";

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden select-none bg-[#F8F9FB]">
      {/* Subtle Architectural Geometry inspired by editorial presentation slides */}
      <svg
        className="absolute -top-32 -left-32 w-[540px] h-[540px] text-[#0E1E5B] opacity-[0.03]"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="1" />
        <circle cx="100" cy="100" r="62" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
        <line x1="12" y1="100" x2="188" y2="100" stroke="currentColor" strokeWidth="0.75" />
        <line x1="100" y1="12" x2="100" y2="188" stroke="currentColor" strokeWidth="0.75" />
      </svg>

      <svg
        className="absolute -bottom-36 -right-32 w-[620px] h-[620px] text-[#4D7D82] opacity-[0.04]"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="1" />
        <circle cx="100" cy="100" r="52" stroke="currentColor" strokeWidth="1" />
      </svg>
    </div>
  );
}
