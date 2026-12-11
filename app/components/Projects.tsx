"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./Icons";
import ScrollReveal from "./ScrollReveal";
import { PORTFOLIO_DATA } from "../data/portfolio-data";

type FilterType = "all" | "fullstack" | "frontend";

export default function Projects() {
  const [filter, setFilter] = useState<FilterType>("all");

  const filteredProjects = PORTFOLIO_DATA.projects.filter((p) => {
    if (filter === "all") return true;
    const isFrontend = p.role.toLowerCase().includes("frontend");
    return filter === "frontend" ? isFrontend : !isFrontend;
  });

  const filterButtons: { id: FilterType; label: string }[] = [
    { id: "all", label: `Semua (${PORTFOLIO_DATA.projects.length})` },
    { id: "fullstack", label: "Full-Stack & API" },
    { id: "frontend", label: "Frontend" },
  ];

  return (
    <section
      id="project"
      className="py-20 sm:py-28 max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 border-t border-[#E2E8F0]"
    >
      {/* Section Header & Filter */}
      <ScrollReveal direction="up">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F172A] leading-[1.15] max-w-2xl">
            Proyek pilihan dalam{" "}
            <span className="text-[#0E1E5B]">web engineering</span> &amp;{" "}
            <span className="text-[#4D7D82]">full-stack architecture</span>.
          </h2>

          {/* Minimalist Filter Switcher */}
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#EFF2F6] border border-[#E2E8F0] self-start md:self-end shrink-0">
            {filterButtons.map((btn) => {
              const active = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setFilter(btn.id)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[#0E1E5B] text-white shadow-2xs"
                      : "text-[#5C677D] hover:text-[#0F172A]"
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>
      </ScrollReveal>

      {/* Asymmetrical Case-Study Grid */}
      <div className="space-y-16 sm:space-y-24">
        {filteredProjects.map((project, idx) => {
          const num = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
          const isReversed = idx % 2 === 1;

          return (
            <ScrollReveal key={project.id} direction="up" delay={60}>
              <article className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-10 border-t border-[#E2E8F0]">
                {/* Image Preview (Alternating 7/5 Composition) */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <a
                    href={project.liveUrl || project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block relative aspect-16/10 w-full rounded-xl overflow-hidden bg-[#E2E8F0] border border-[#E2E8F0] group/img focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E1E5B]"
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 1024px) 100vw, 680px"
                      className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/img:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-[#0E1E5B]/0 group-hover/img:bg-[#0E1E5B]/10 transition-colors duration-300" />
                    <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/95 text-[#0E1E5B] flex items-center justify-center opacity-0 translate-y-1 group-hover/img:opacity-100 group-hover/img:translate-y-0 transition-all duration-300 shadow-sm">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </a>
                </div>

                {/* Editorial Details */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-between ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="text-xs font-mono font-semibold text-[#4D7D82] uppercase tracking-wider">
                        {num} · {project.category}
                      </span>
                      <span className="text-xs font-mono text-[#5C677D]">
                        {project.year} · {project.role}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] leading-tight mb-3 group-hover:text-[#0E1E5B] transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-sm text-[#5C677D] leading-relaxed mb-5">
                      {project.description}
                    </p>

                    {/* Concise Highlights for Lead Project */}
                    {idx === 0 && project.highlights && project.highlights.length > 0 && (
                      <ul className="space-y-1.5 mb-5 pl-4 border-l border-[#0E1E5B]/25 text-xs text-[#334155]">
                        {project.highlights.slice(0, 3).map((hl, hIdx) => (
                          <li key={hIdx}>{hl}</li>
                        ))}
                      </ul>
                    )}

                    {/* Tech Labels */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {(project.stack || project.tags).map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-mono px-2.5 py-1 rounded bg-[#EFF2F6] text-[#0F172A]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E2E8F0]">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0E1E5B] hover:bg-[#162C7A] text-white text-xs font-semibold transition-colors"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#CBD5E1] bg-white hover:border-[#0E1E5B] text-[#0F172A] hover:text-[#0E1E5B] text-xs font-semibold transition-colors"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
