"use client";

import React, { useEffect, useState } from "react";
import { PORTFOLIO_DATA } from "../data/portfolio-data";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setShouldRender(false), 0);
      return () => clearTimeout(t);
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsLoaded(true);
            setTimeout(() => setShouldRender(false), 650);
          }, 180);
          return 100;
        }
        return Math.min(prev + 18, 100);
      });
    }, 55);

    return () => clearInterval(interval);
  }, []);

  if (!shouldRender) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#0E1E5B] flex flex-col items-center justify-center px-6 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        isLoaded ? "-translate-y-full pointer-events-none" : "translate-y-0"
      }`}
    >
      <div className="max-w-4xl w-full flex flex-col items-center text-center">
        <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-white/60 mb-4">
          {PORTFOLIO_DATA.personal.title}
        </span>

        {/* Split Editorial Curtain Typography inspired by reference video */}
        <div className="font-display font-bold uppercase tracking-tight leading-none text-4xl sm:text-6xl lg:text-7xl select-none mb-8">
          <span className="text-[#699DA3] block sm:inline">SALSABILA </span>
          <span className="text-white block sm:inline">ANANDITA</span>
        </div>

        {/* Hairline Progress Bar */}
        <div className="w-56 max-w-[70vw] h-[2px] bg-white/15 overflow-hidden rounded-full mb-3">
          <div
            className="h-full bg-white transition-all duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <span className="text-[11px] font-mono text-white/50 tabular-nums">
          {progress}%
        </span>
      </div>
    </div>
  );
}
