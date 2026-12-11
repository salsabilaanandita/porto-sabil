"use client";

import React, { useState, useEffect } from "react";
import { ArrowRight, X } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { Experience as ExperienceData, PORTFOLIO_DATA } from "../data/portfolio-data";

export default function Experience() {
  const [selectedExperience, setSelectedExperience] = useState<ExperienceData | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedExperience(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="experience"
      className="py-20 sm:py-28 max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 border-t border-[#E2E8F0]"
    >
      <ScrollReveal direction="up">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F172A] leading-[1.15] max-w-2xl">
            Pengalaman industri di{" "}
            <span className="text-[#0E1E5B]">pengembangan web</span> &amp;{" "}
            <span className="text-[#4D7D82]">software quality assurance</span>.
          </h2>
          <p className="text-xs sm:text-sm text-[#5C677D] max-w-xs leading-relaxed">
            Kontribusi langsung pada sistem perbankan, aplikasi multi-role, serta analisis alur dan pengujian.
          </p>
        </div>
      </ScrollReveal>

      {/* Editorial Timeline Entries */}
      <div className="space-y-12">
        {PORTFOLIO_DATA.experiences.map((exp) => (
          <div key={exp.id} className="border-t border-[#E2E8F0] pt-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
              {/* Timeline Meta */}
              <div className="lg:col-span-4 space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-mono font-semibold text-[#0E1E5B]">
                    {exp.period}
                  </span>
                  {exp.duration && (
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#0E1E5B]/8 text-[#0E1E5B] font-medium">
                      {exp.duration}
                    </span>
                  )}
                </div>
                <h3 className="font-display text-2xl font-bold text-[#0F172A]">
                  {exp.company}
                </h3>
                <p className="text-xs font-mono text-[#5C677D]">{exp.location}</p>
                <p className="text-sm font-semibold text-[#4D7D82] pt-1">
                  {exp.role}
                </p>
              </div>

              {/* Overview & Action */}
              <div className="lg:col-span-8 space-y-5">
                <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                  {exp.description}
                </p>

                {exp.details && (
                  <button
                    type="button"
                    onClick={() => setSelectedExperience(exp)}
                    className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#0E1E5B] hover:text-[#4D7D82] transition-colors cursor-pointer"
                  >
                    <span>Lihat detail lengkap &amp; tanggung jawab</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Inline Project Contributions Grid (Banking & Web Systems) */}
            {exp.details?.projects && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-[#E2E8F0]/70">
                {exp.details.projects.map((proj, pIdx) => (
                  <ScrollReveal key={proj.name} direction="up" delay={pIdx * 80}>
                    <div className="h-full p-6 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#0E1E5B]/40 transition-colors flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="text-[11px] font-mono text-[#4D7D82] font-semibold uppercase tracking-wider">
                            {proj.role}
                          </span>
                          <span className="text-[11px] font-mono text-[#94A3B8]">
                            0{pIdx + 1}
                          </span>
                        </div>
                        <h4 className="font-display text-lg font-bold text-[#0F172A] mb-2">
                          {proj.name}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#5C677D] leading-relaxed mb-5">
                          {proj.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#E2E8F0]/60">
                        {proj.tools.map((tool) => (
                          <span
                            key={tool}
                            className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#F1F5F9] text-[#334155]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Clean Modal for Complete Responsibilities & Pillars */}
      {selectedExperience?.details && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-xs sm:p-6"
          onClick={() => setSelectedExperience(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedExperience(null)}
              aria-label="Tutup detail pengalaman"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#F1F5F9] text-[#0F172A] hover:bg-[#E2E8F0] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-8 pr-10">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4D7D82] block mb-1">
                {selectedExperience.company} · {selectedExperience.period}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
                {selectedExperience.role}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5C677D]">
                {selectedExperience.details.overview}
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="mb-3 text-xs font-mono font-semibold uppercase tracking-wider text-[#0E1E5B]">
                  Tanggung Jawab Utama
                </h4>
                <ul className="space-y-2.5 border-t border-[#E2E8F0] pt-4">
                  {selectedExperience.details.responsibilities.map((item, rIdx) => (
                    <li key={rIdx} className="flex items-start gap-3 text-xs sm:text-sm leading-relaxed text-[#334155]">
                      <span className="font-mono text-[11px] text-[#4D7D82] font-semibold mt-0.5">
                        0{rIdx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
