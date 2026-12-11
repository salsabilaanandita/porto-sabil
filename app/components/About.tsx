"use client";

import React from "react";
import ScrollReveal from "./ScrollReveal";
import Counter from "./Counter";
import { PORTFOLIO_DATA } from "../data/portfolio-data";

export default function About() {
  const specs = [
    { label: "Role", value: PORTFOLIO_DATA.personal.title },
    { label: "Status", value: "Fresh Graduate · Open to Work" },
    { label: "Education", value: "SMK Wikrama Bogor — PPLG (2023–2026)" },
    { label: "Internship", value: "PT. Mede Media Softika — Jakarta Selatan" },
    { label: "Location", value: PORTFOLIO_DATA.personal.location },
  ];

  return (
    <section
      id="about"
      className="py-20 sm:py-28 max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 border-t border-[#E2E8F0]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left Column: Editorial Statement + Clean Spec Table */}
        <div className="lg:col-span-5">
          <ScrollReveal direction="up">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] leading-[1.15] mb-8">
              Membangun aplikasi web yang{" "}
              <span className="text-[#0E1E5B]">terstruktur</span>,{" "}
              <span className="text-[#4D7D82]">teruji</span>, dan siap produksi.
            </h2>

            <dl className="border-t border-[#E2E8F0]">
              {specs.map((item) => (
                <div
                  key={item.label}
                  className="py-3.5 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4"
                >
                  <dt className="text-xs font-mono uppercase tracking-wider text-[#5C677D] shrink-0">
                    {item.label}
                  </dt>
                  <dd className="text-xs sm:text-sm font-medium text-[#0F172A] sm:text-right">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </ScrollReveal>
        </div>

        {/* Right Column: Editorial Narrative & Clean Hairline Metrics */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-10">
          <ScrollReveal direction="up" delay={100}>
            <div className="space-y-5 text-sm sm:text-base text-[#334155] leading-[1.75]">
              {PORTFOLIO_DATA.personal.aboutShort.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? "text-base sm:text-lg text-[#0F172A] font-medium" : ""}>
                  {paragraph}
                </p>
              ))}
            </div>
          </ScrollReveal>

          {/* Clean Hairline Metrics Strip */}
          <ScrollReveal direction="up" delay={180}>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-[#E2E8F0]">
              {PORTFOLIO_DATA.stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <Counter
                    targetValue={stat.value}
                    suffix={stat.suffix}
                    className="font-display font-bold text-3xl sm:text-4xl text-[#0E1E5B] tracking-tight tabular-nums"
                  />
                  <span className="text-xs font-mono text-[#5C677D] mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
