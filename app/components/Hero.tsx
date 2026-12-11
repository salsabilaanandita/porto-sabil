"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight, ArrowDown, ChevronLeft, ChevronRight } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "./Icons";
import { PORTFOLIO_DATA } from "../data/portfolio-data";

export default function Hero() {
  const roles = PORTFOLIO_DATA.personal.typewriterRoles;
  const [activeNoteIdx, setActiveNoteIdx] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setActiveNoteIdx((prev) => (prev + 1) % roles.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [roles.length]);

  const prevNote = () => {
    setActiveNoteIdx((prev) => (prev > 0 ? prev - 1 : roles.length - 1));
  };

  const nextNote = () => {
    setActiveNoteIdx((prev) => (prev + 1) % roles.length);
  };

  return (
    <section
      id="home"
      className="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 pt-10 sm:pt-14 pb-16 sm:pb-24"
    >
      {/* Top Presentation Metadata & Index Switcher (echoing video top-right index card) */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#E2E8F0] animate-fade-up opacity-0">
        <div className="flex items-center gap-3 text-xs font-mono text-[#5C677D]">
          <span className="inline-block w-2 h-2 rounded-full bg-[#4D7D82]" />
          <span className="uppercase tracking-wider text-[#0F172A] font-medium">
            {PORTFOLIO_DATA.personal.location}
          </span>
          <span className="text-[#CBD5E1]">/</span>
          <span>SMK Wikrama Bogor (PPLG 2023–2026)</span>
        </div>

        {/* Interactive Focus Counter */}
        <div className="flex items-center gap-3">
          <div className="flex items-baseline gap-1 font-display tabular-nums">
            <span className="text-xl font-bold text-[#0E1E5B]">
              0{activeNoteIdx + 1}
            </span>
            <span className="text-xs font-mono text-[#94A3B8]">
              / 0{roles.length}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={prevNote}
              aria-label="Previous focus role"
              className="w-8 h-8 rounded-full border border-[#E2E8F0] bg-white hover:border-[#0E1E5B] text-[#0E1E5B] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextNote}
              aria-label="Next focus role"
              className="w-8 h-8 rounded-full bg-[#0E1E5B] hover:bg-[#162C7A] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Asymmetrical Editorial Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-10 sm:pt-14">
        {/* Left: Giant Editorial Split Name + Title + CTAs */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div className="animate-fade-up animation-delay-100 opacity-0">
            <p className="text-sm sm:text-base font-medium text-[#4D7D82] tracking-wide uppercase mb-4">
              {PORTFOLIO_DATA.personal.title}
            </p>

            {/* Giant Split Display Typography inspired by reference video */}
            <h1 className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.96] text-[clamp(2.65rem,6.5vw,5.25rem)] mb-6">
              <span className="text-[#4D7D82] block">SALSABILA</span>
              <span className="text-[#0E1E5B] block">ANANDITA PUTRI</span>
            </h1>

            <p className="text-sm sm:text-base text-[#5C677D] leading-relaxed max-w-xl mb-8">
              {PORTFOLIO_DATA.personal.tagline}
            </p>
          </div>

          {/* Primary CTAs & Social Row */}
          <div className="flex flex-wrap items-center gap-3.5 mb-8 animate-fade-up animation-delay-200 opacity-0">
            <a
              href="#project"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#0E1E5B] hover:bg-[#162C7A] text-white text-xs sm:text-sm font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
            >
              <span>View My Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#CBD5E1] bg-white hover:border-[#0E1E5B] text-[#0F172A] hover:text-[#0E1E5B] text-xs sm:text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Contact Me</span>
            </a>
          </div>

          {/* Social Links & Scroll Hint */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#E2E8F0] animate-fade-up animation-delay-300 opacity-0">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-[#5C677D]">Connect:</span>
              <a
                href={PORTFOLIO_DATA.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-md border border-[#E2E8F0] bg-white text-[#5C677D] hover:text-[#0E1E5B] hover:border-[#0E1E5B] transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-md border border-[#E2E8F0] bg-white text-[#5C677D] hover:text-[#0E1E5B] hover:border-[#0E1E5B] transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={PORTFOLIO_DATA.personal.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2 rounded-md border border-[#E2E8F0] bg-white text-[#5C677D] hover:text-[#0E1E5B] hover:border-[#0E1E5B] transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            </div>

            <a
              href="#about"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#5C677D] hover:text-[#0E1E5B] transition-colors"
            >
              <span>Scroll to explore</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Right: Asymmetrical Portrait Composition + Editorial Focus Card */}
        <div className="lg:col-span-5 flex flex-col gap-4 animate-fade-up animation-delay-300 opacity-0">
          <div className="relative aspect-[4/4.3] w-full max-w-[380px] mx-auto lg:ml-auto rounded-xl overflow-hidden bg-[#E2E8F0] border border-[#E2E8F0]">
            <Image
              src={PORTFOLIO_DATA.personal.avatar || "/salsabila-formal.jpg"}
              alt={PORTFOLIO_DATA.personal.name}
              fill
              sizes="(max-width: 1024px) 100vw, 380px"
              className="object-cover object-[50%_18%] grayscale hover:grayscale-0 transition-all duration-700"
              priority
            />
          </div>

          {/* Editorial Focus Card (mirrors bottom-right note card in reference video) */}
          <div className="w-full max-w-[380px] mx-auto lg:ml-auto bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
            <div className="h-[2px] w-full bg-[#E2E8F0] overflow-hidden">
              <div
                key={activeNoteIdx}
                className="h-full bg-[#0E1E5B] animate-progress-bar"
              />
            </div>
            <div className="p-4 sm:p-5">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#4D7D82] font-semibold block mb-1.5">
                Current Focus · 0{activeNoteIdx + 1}
              </span>
              <p className="text-xs sm:text-sm font-medium text-[#0F172A] leading-relaxed min-h-[2.75rem]">
                {roles[activeNoteIdx]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
