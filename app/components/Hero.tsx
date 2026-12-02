"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  InstagramIcon,
} from "./Icons";
import Counter from "./Counter";
import { PORTFOLIO_DATA } from "../data/portfolio-data";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const roles = PORTFOLIO_DATA.personal.typewriterRoles;
    if (!roles || roles.length === 0) return;

    const currentFullText = roles[roleIndex];
    const typingSpeed = isDeleting ? 20 : 45;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentFullText.length) {
          setDisplayText(currentFullText.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentFullText.slice(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="flex flex-col justify-center max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 pt-28 sm:pt-36 lg:pt-40 pb-16 overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-12 sm:mb-16">
        {/* Left Column: Expressive Headline & CTAs */}
        <div className="lg:col-span-7">
          {/* Headline */}
          <div className="mb-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111111] leading-[1.1] animate-fade-up animation-delay-100 opacity-0 font-display">
              Hi, I&apos;m {PORTFOLIO_DATA.personal.name}.
            </h1>
          </div>

          {/* Dynamic Typewriter Role */}
          <div className="mb-5 min-h-[30px] font-mono text-base sm:text-lg md:text-xl font-semibold text-[#0071e3] tracking-tight animate-fade-up animation-delay-150 opacity-0">
            <span>
              {displayText}
              <span className="inline-block w-[2.5px] h-5 sm:h-6 bg-[#0071e3] animate-pulse ml-1.5 align-middle rounded-full" />
            </span>
          </div>

          {/* Concise Tagline */}
          <div className="max-w-xl mb-8 animate-fade-up animation-delay-200 opacity-0">
            <p className="text-sm sm:text-base text-[#6e6e73] leading-relaxed font-normal">
              {PORTFOLIO_DATA.personal.tagline}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 mb-8 animate-fade-up animation-delay-300 opacity-0">
            <a
              href={PORTFOLIO_DATA.personal.resumePdf || "/Salsabila%20Anandita%20Putri.pdf"}
              download="Salsabila Anandita Putri.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111111] hover:bg-[#0071e3] text-white text-xs sm:text-sm font-semibold tracking-wide uppercase transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:scale-95 cursor-pointer group"
            >
              <Download className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              <span>DOWNLOAD RESUME</span>
            </a>
            <a
              href="#project"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#e5e5ea] bg-white/80 hover:bg-white text-[#111111] hover:text-[#0071e3] hover:border-[#d1d1d6] text-xs sm:text-sm font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer shadow-xs"
            >
              <span>Lihat Proyek</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Social Links Row */}
          <div className="flex flex-wrap items-center gap-3 animate-fade-up animation-delay-400 opacity-0">
            <span className="text-xs text-[#86868b] font-medium mr-1">Sosial Media:</span>
            <a
              href={PORTFOLIO_DATA.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 text-[#6e6e73] hover:text-[#0071e3] hover:bg-black/[0.04] rounded-full transition-all hover:-translate-y-0.5 active:scale-95"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 text-[#6e6e73] hover:text-[#111111] hover:bg-black/[0.04] rounded-full transition-all hover:-translate-y-0.5 active:scale-95"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.personal.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="p-2 text-[#6e6e73] hover:text-rose-500 hover:bg-black/[0.04] rounded-full transition-all hover:-translate-y-0.5 active:scale-95"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Right Column: Profile Photo */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end animate-fade-up animation-delay-300 opacity-0">
          <div className="relative w-[260px] sm:w-[290px] lg:w-[320px] xl:w-[340px] aspect-square">
            {/* Ambient subtle glow */}
            <div className="absolute -inset-3 bg-gradient-to-tr from-[#0071e3]/8 to-transparent rounded-3xl blur-xl -z-10" />

            {/* Photo Card with Refined Minimal Border */}
            <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-lg border border-black/[0.05] bg-[#f0f0f3] transition-all duration-300 hover:shadow-xl group">
              <Image
                src={PORTFOLIO_DATA.personal.avatar || "/salsabila-formal.jpg"}
                alt={PORTFOLIO_DATA.personal.name}
                fill
                sizes="(max-width: 640px) 260px, 340px"
                className="object-cover object-[50%_20%] grayscale contrast-[1.04] group-hover:grayscale-0 transition-all duration-700 ease-out"
                priority
              />
            </div>

            {/* Floating Skill Badges: Clean Glass Frosted Chips */}
            {PORTFOLIO_DATA.floatingSkills.map((chip, idx) => (
              <div
                key={idx}
                className={`absolute ${chip.delayClass} z-20`}
                style={{
                  top: chip.top,
                  bottom: chip.bottom,
                  left: chip.left,
                  right: chip.right,
                }}
              >
                <div className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-[#111111] bg-white/90 backdrop-blur-md rounded-full border border-black/[0.06] shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all cursor-default select-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0071e3]" />
                  <span>{chip.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Grid with Clean Whitespace & Elegant Typography */}
      <div className="w-full pt-10 border-t border-[#e5e5ea]/80 animate-fade-up animation-delay-500 opacity-0">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10 w-full max-w-4xl mx-auto">
          {PORTFOLIO_DATA.stats.map((stat, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center py-3 px-4 rounded-2xl hover:bg-black/[0.02] transition-colors cursor-default group"
            >
              <Counter
                targetValue={stat.value}
                suffix={stat.suffix}
                className="font-bold text-3xl sm:text-4xl lg:text-5xl text-[#111111] tracking-tight font-display group-hover:text-[#0071e3] transition-colors"
              />
              <span className="text-xs sm:text-sm text-[#6e6e73] font-medium mt-1 tracking-wide whitespace-nowrap">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
