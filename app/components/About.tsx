"use client";

import React from "react";
import ScrollReveal from "./ScrollReveal";
import Counter from "./Counter";
import { PORTFOLIO_DATA } from "../data/portfolio-data";

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 border-t border-[#e5e5ea]/80 overflow-hidden">
      {/* Header Eyebrow */}
      <ScrollReveal direction="up" delay={0}>
        <div className="flex items-center gap-3 mb-4 relative z-10">
          <span className="text-xs font-mono font-bold text-[#0071e3] tracking-widest uppercase">
            01
          </span>
          <span className="text-xs font-mono uppercase tracking-widest text-[#86868b]">
            TENTANG SAYA
          </span>
          <div className="h-[1px] w-12 bg-[#e5e5ea]" />
        </div>

        {/* Big Headline */}
        <div className="mb-14 relative z-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111111] leading-[1.15] max-w-3xl">
            Mengembangkan sistem{" "}
            <span className="text-[#0071e3]">backend</span>,{" "}
            <span className="text-[#6e6e73]">REST API</span> &amp;{" "}
            <span>aplikasi web modern.</span>
          </h2>
        </div>
      </ScrollReveal>

      {/* 2-Column Content: Code Editor Card Left & Narrative with Metric Boxes Right */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Column: Code Editor Box */}
        <div className="lg:col-span-6">
          <ScrollReveal direction="up" delay={150}>
            <div className="rounded-2xl bg-[#111111] text-white p-6 sm:p-7 font-mono text-xs sm:text-sm border border-zinc-800 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-default">
              {/* Editor Top Bar */}
              <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-white/10 text-slate-400 text-xs">
                <span>// developer.ts</span>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
              </div>

              {/* Code Snippet */}
              <div className="space-y-1.5 text-slate-300 leading-relaxed">
                <p>
                  <span className="text-[#0071e3]">const</span>{" "}
                  <span className="text-emerald-400 font-semibold">developer</span> = {"{"}
                </p>
                <div className="pl-6 space-y-1">
                  <p>
                    <span className="text-slate-400">name:</span>{" "}
                    <span className="text-emerald-300">&quot;{PORTFOLIO_DATA.personal.name}&quot;</span>,
                  </p>
                  <p>
                    <span className="text-slate-400">role:</span>{" "}
                    <span className="text-sky-300">&quot;{PORTFOLIO_DATA.personal.title}&quot;</span>,
                  </p>
                  <p>
                    <span className="text-slate-400">focus:</span> [
                  </p>
                  <div className="pl-6 space-y-1 text-amber-300">
                    {PORTFOLIO_DATA.skills.map((skillCat, idx) => (
                      <p key={idx}>
                        &quot;{skillCat.category}&quot;,
                      </p>
                    ))}
                  </div>
                  <p>],</p>
                  <p>
                    <span className="text-slate-400">location:</span>{" "}
                    <span className="text-emerald-300">&quot;{PORTFOLIO_DATA.personal.location}&quot;</span>
                  </p>
                </div>
                <p>{"};"}</p>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Right Column: Narrative & Metric Badges */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
          <ScrollReveal direction="up" delay={200}>
            <div className="space-y-4 text-[#48484a] text-sm sm:text-base leading-relaxed font-normal">
              {PORTFOLIO_DATA.personal.aboutShort.map((paragraph, pIdx) => (
                <p key={pIdx}>
                  {paragraph}
                </p>
              ))}
            </div>
          </ScrollReveal>

          {/* GitHub Repository & Experience Stats */}
          <ScrollReveal direction="up" delay={300}>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white/70 border border-[#e5e5ea] hover:border-[#d1d1d6] shadow-2xs hover:shadow-xs transition-all text-left group cursor-default">
                <Counter
                  targetValue={30}
                  suffix="+"
                  className="font-bold text-2xl sm:text-3xl text-[#111111] tracking-tight font-display block mb-1 group-hover:text-[#0071e3] transition-colors"
                />
                <span className="text-[10px] sm:text-xs font-mono font-medium uppercase tracking-wider text-[#86868b] block">
                  GitHub Repositories
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-white/70 border border-[#e5e5ea] hover:border-[#d1d1d6] shadow-2xs hover:shadow-xs transition-all text-left group cursor-default">
                <Counter
                  targetValue={1}
                  suffix=""
                  className="font-bold text-2xl sm:text-3xl text-[#111111] tracking-tight font-display block mb-1 group-hover:text-[#0071e3] transition-colors"
                />
                <span className="text-[10px] sm:text-xs font-mono font-medium uppercase tracking-wider text-[#86868b] block">
                  Pengalaman PKL
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
