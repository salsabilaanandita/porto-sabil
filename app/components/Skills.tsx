"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  ShieldCheck,
  Database,
  Workflow,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import {
  ReactLogo,
  NextjsLogo,
  TypeScriptLogo,
  JavaScriptLogo,
  TailwindLogo,
  GoLogo,
  PostgreSQLLogo,
  MongoDBLogo,
  GitLogo,
  GitHubLogo,
  BootstrapLogo,
  VueLogo,
  LaravelLogo,
  ExpressLogo,
  LumenLogo,
  RestApiLogo,
  MySQLLogo,
  NeonLogo,
  VercelLogo,
  LaragonLogo,
  VSCodeLogo,
  AntigravityLogo,
  QALogo,
  TestScenarioLogo,
  BugReportLogo,
  SystemAnalystLogo,
  PHPLogo,
  CodeIgniterLogo,
  HTML5Logo,
  CSS3Logo,
} from "./BrandLogos";

import { skills } from "../data/portfolio-data";

// Mapping of skill names to their authentic brand SVG logos and role subtitles
const skillMetaMap: Record<
  string,
  {
    Logo: React.ComponentType<{ className?: string }>;
    image?: string;
    tag: string;
    dot: string;
  }
> = {
  // Quality Assurance
  "Quality Assurance": { Logo: QALogo, tag: "QA & Verification", dot: "bg-[#0071E3]" },
  "Manual Testing": { Logo: QALogo, tag: "QA & Verification", dot: "bg-emerald-500" },
  "Functional Testing": { Logo: QALogo, tag: "Functional Testing", dot: "bg-teal-500" },
  "Test Scenarios": { Logo: TestScenarioLogo, tag: "Test Case Design", dot: "bg-emerald-600" },
  "Bug Reporting": { Logo: BugReportLogo, tag: "Defect Tracking", dot: "bg-rose-500" },
  "UI/UX Verification": { Logo: QALogo, tag: "UI Quality Audit", dot: "bg-amber-500" },
  "Dokumentasi Pengujian": { Logo: TestScenarioLogo, tag: "Test Documentation", dot: "bg-sky-500" },

  // System Analysis
  "System Analysis": { Logo: SystemAnalystLogo, tag: "Architecture & Flow", dot: "bg-violet-500" },
  "Analisis Sistem": { Logo: SystemAnalystLogo, tag: "Business Process", dot: "bg-violet-500" },
  "Flowchart": { Logo: SystemAnalystLogo, tag: "Process Mapping", dot: "bg-indigo-500" },
  "ERD": { Logo: SystemAnalystLogo, tag: "Entity Relationship", dot: "bg-purple-500" },
  "Class Diagram": { Logo: SystemAnalystLogo, tag: "UML Architecture", dot: "bg-fuchsia-500" },

  // Web Development
  "PHP": { Logo: PHPLogo, tag: "Server-Side Scripting", dot: "bg-[#777BB4]" },
  "CodeIgniter": { Logo: CodeIgniterLogo, tag: "PHP MVC Framework", dot: "bg-[#EE4326]" },
  "HTML": { Logo: HTML5Logo, tag: "Semantic Markup", dot: "bg-[#E34F26]" },
  "HTML5": { Logo: HTML5Logo, tag: "Semantic Markup", dot: "bg-[#E34F26]" },
  "CSS": { Logo: CSS3Logo, tag: "Styling & Layout", dot: "bg-[#1572B6]" },
  "CSS3": { Logo: CSS3Logo, tag: "Styling & Layout", dot: "bg-[#1572B6]" },

  // Frameworks & Languages
  "Next.js": { Logo: NextjsLogo, tag: "Full-Stack Framework", dot: "bg-black" },
  "Next.Js": { Logo: NextjsLogo, tag: "Full-Stack Framework", dot: "bg-black" },
  "React.js": { Logo: ReactLogo, tag: "UI Library", dot: "bg-[#00D8FF]" },
  "TypeScript": { Logo: TypeScriptLogo, image: "/ts.png", tag: "Strict Typed JS", dot: "bg-[#3178C6]" },
  "JavaScript": { Logo: JavaScriptLogo, image: "/js.png", tag: "Web Programming", dot: "bg-[#F7DF1E]" },
  "Golang": { Logo: GoLogo, image: "/golang.png", tag: "Backend & Systems", dot: "bg-[#00ACD7]" },
  "Bootstrap": { Logo: BootstrapLogo, tag: "CSS Framework", dot: "bg-[#7952B3]" },
  "Tailwind CSS": { Logo: TailwindLogo, tag: "Utility-First CSS", dot: "bg-[#38BDF8]" },
  "Vue.js": { Logo: VueLogo, tag: "Progressive Framework", dot: "bg-[#41B883]" },
  "Express": { Logo: ExpressLogo, tag: "Node.js Framework", dot: "bg-zinc-800" },
  "Laravel": { Logo: LaravelLogo, image: "/laravel.png", tag: "PHP Web Framework", dot: "bg-[#FF2D20]" },
  "PostgreSQL": { Logo: PostgreSQLLogo, image: "/postgresql.png", tag: "Relational Database", dot: "bg-[#336791]" },
  "Neon.tech": { Logo: NeonLogo, tag: "Serverless Postgres", dot: "bg-[#00E599]" },
  "Lumen": { Logo: LumenLogo, image: "/lumen.png", tag: "Micro-Framework", dot: "bg-[#E24B2C]" },
  "REST APIs": { Logo: RestApiLogo, tag: "API Architecture", dot: "bg-[#0071E3]" },
  "MySQL": { Logo: MySQLLogo, image: "/mysql.png", tag: "Relational Database", dot: "bg-[#00758F]" },
  "MySql": { Logo: MySQLLogo, image: "/mysql.png", tag: "Relational Database", dot: "bg-[#00758F]" },
  "MongoDB": { Logo: MongoDBLogo, image: "/mongodb.png", tag: "Document Database", dot: "bg-[#47A248]" },
  "Git": { Logo: GitLogo, tag: "Version Control", dot: "bg-[#F05032]" },
  "GitHub": { Logo: GitHubLogo, tag: "Code Collaboration", dot: "bg-zinc-900" },
  "Vercel": { Logo: VercelLogo, tag: "Cloud Deployment", dot: "bg-black" },
  "Laragon": { Logo: LaragonLogo, image: "/laragon.jpg", tag: "Local Dev Server", dot: "bg-[#0E83CD]" },
  "VS Code": { Logo: VSCodeLogo, image: "/vscode.jpg", tag: "Code Editor", dot: "bg-[#007ACC]" },
  "VsCode": { Logo: VSCodeLogo, image: "/vscode.jpg", tag: "Code Editor", dot: "bg-[#007ACC]" },
  "Antigravity": { Logo: AntigravityLogo, image: "/antigravity.jpg", tag: "Agentic AI IDE", dot: "bg-[#4285F4]" },
};

// Skill Categories configured for slides
const categorySlides = [
  {
    id: "web",
    title: "Web Development",
    shortLabel: "Web Dev",
    subtitle: "Frontend & Full-Stack",
    description: "Pengembangan antarmuka modern, reaktif, dan arsitektur web responsif.",
    badge: "11 Teknologi",
    Icon: Code2,
    badgeColor: "bg-blue-50 text-[#0071e3] border-blue-200/70",
    items: skills.find((s) => s.category.includes("Web"))?.items || [],
  },
  {
    id: "qa",
    title: "Quality Assurance (QA)",
    shortLabel: "Quality Assurance",
    subtitle: "Testing & Quality Verification",
    description: "Pengujian fungsional sistematis, perancangan skenario uji, dan pelaporan bug.",
    badge: "6 Metodologi",
    Icon: ShieldCheck,
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
    items: skills.find((s) => s.category.includes("Quality"))?.items || [],
  },
  {
    id: "backend",
    title: "Database & Backend",
    shortLabel: "Database & API",
    subtitle: "Server & Persistence",
    description: "Perancangan backend RESTful API, database relasional & no-SQL, serta query data.",
    badge: "7 Teknologi",
    Icon: Database,
    badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200/70",
    items: skills.find((s) => s.category.includes("Database"))?.items || [],
  },
  {
    id: "tools",
    title: "Analisis Sistem & Tools",
    shortLabel: "Tools & Analisis",
    subtitle: "Workflow & UML Modeling",
    description: "Analisis kebutuhan alur bisnis, pemodelan ERD & flowchart, serta instrumen development.",
    badge: "9 Tools & Metrik",
    Icon: Workflow,
    badgeColor: "bg-purple-50 text-purple-700 border-purple-200/70",
    items: skills.find((s) => s.category.includes("Analisis"))?.items || [],
  },
];

// Extract unique skills from user's skill list maintaining order for marquee
const uniqueSkillNames: string[] = [];
skills.forEach((group) => {
  group.items.forEach((item) => {
    if (!uniqueSkillNames.includes(item)) {
      uniqueSkillNames.push(item);
    }
  });
});

const allSkills = uniqueSkillNames.map((name) => {
  const meta = skillMetaMap[name] || {
    Logo: RestApiLogo,
    tag: "Technology",
    dot: "bg-blue-500",
  };
  return {
    name,
    tag: meta.tag,
    dot: meta.dot,
    Logo: meta.Logo,
    image: meta.image,
  };
});

const marqueeRow1 = allSkills.slice(0, Math.ceil(allSkills.length / 2));
const marqueeRow2 = allSkills.slice(Math.ceil(allSkills.length / 2));

export default function Skills() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const numSlides = categorySlides.length;

  const prevSlide = () => {
    setActiveSlide((prev) => (prev > 0 ? prev - 1 : numSlides - 1));
  };

  const nextSlide = () => {
    setActiveSlide((prev) => (prev < numSlides - 1 ? prev + 1 : 0));
  };

  // Touch Swipe for mobile devices
  const minSwipeDistance = 45;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > minSwipeDistance) {
      nextSlide();
    } else if (distance < -minSwipeDistance) {
      prevSlide();
    }
  };

  // Keyboard navigation when section is in viewport
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const el = document.getElementById("skill");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.8 && rect.bottom > window.innerHeight * 0.2;
      if (!inView) return;

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevSlide();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        nextSlide();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section
      id="skill"
      className="relative py-24 sm:py-32 max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 border-t border-[#e5e5ea]/80 overflow-hidden"
    >
      {/* Section Header with Integrated Slide Controls */}
      <ScrollReveal direction="up" delay={0}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono font-bold text-[#0071e3] tracking-widest uppercase">
                02
              </span>
              <span className="text-xs font-mono uppercase tracking-widest text-[#86868b]">
                TECH STACK &amp; KEAHLIAN
              </span>
              <div className="h-[1px] w-12 bg-[#e5e5ea]" />
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111111] leading-[1.15]">
                Penguasaan tech stack modern, backend API &amp; arsitektur sistem.
              </h2>
            </div>
          </div>

          {/* Navigation Controller in Header */}
          <div className="flex items-center gap-3 shrink-0 self-start md:self-end">
            <div className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-white/90 backdrop-blur-md border border-[#e5e5ea] shadow-xs select-none">
              {/* Slide Counter */}
              <div className="flex items-center gap-2 px-3 py-1 font-mono text-xs">
                <span className="w-2 h-2 rounded-full bg-[#0071e3]" />
                <span className="font-bold text-[#111111] text-sm">0{activeSlide + 1}</span>
                <span className="text-slate-300 font-normal">/</span>
                <span className="text-[#86868b] font-medium text-xs">0{numSlides}</span>
              </div>

              {/* Subtle Glass Divider */}
              <div className="h-5 w-[1px] bg-[#e5e5ea]" />

              {/* Prev Button */}
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Kategori keahlian sebelumnya"
                className="w-8 h-8 rounded-xl bg-black/[0.03] hover:bg-black/[0.08] text-[#111111] border border-transparent active:scale-95 transition-all duration-200 flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Next Button */}
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Kategori keahlian selanjutnya"
                className="w-8 h-8 rounded-xl bg-[#111111] hover:bg-[#0071e3] text-white active:scale-95 transition-all duration-200 flex items-center justify-center cursor-pointer shadow-xs"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Running Marquee Ticker Stream */}
      <ScrollReveal direction="up" delay={50}>
        <div className="mb-10 relative z-10 overflow-hidden py-2 -mx-6 px-6">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 sm:w-40 bg-gradient-to-r from-[#fafafa] via-[#fafafa]/90 to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 sm:w-40 bg-gradient-to-l from-[#fafafa] via-[#fafafa]/90 to-transparent z-10" />

          <div className="animate-marquee flex gap-4 py-1 mb-1.5">
            {[...marqueeRow1, ...marqueeRow1, ...marqueeRow1].map((item, idx) => (
              <div
                key={`m1-${idx}`}
                className="flex items-center gap-3 px-2 py-1 shrink-0 bg-transparent border-0 hover:opacity-75 transition-opacity"
              >
                <span className={`w-2 h-2 rounded-full ${item.dot} opacity-80`} />
                <span className="text-sm sm:text-base font-bold text-[#111111] tracking-tight">
                  {item.name}
                </span>
                <span className="text-[#86868b] font-mono text-xs ml-1">/</span>
              </div>
            ))}
          </div>

          <div className="animate-marquee-reverse flex gap-4 py-1">
            {[...marqueeRow2, ...marqueeRow2, ...marqueeRow2].map((item, idx) => (
              <div
                key={`m2-${idx}`}
                className="flex items-center gap-3 px-2 py-1 shrink-0 bg-transparent border-0 hover:opacity-75 transition-opacity"
              >
                <span className={`w-2 h-2 rounded-full ${item.dot} opacity-80`} />
                <span className="text-sm sm:text-base font-bold text-[#111111] tracking-tight">
                  {item.name}
                </span>
                <span className="text-[#86868b] font-mono text-xs ml-1">/</span>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* Category Tabs Switcher (Direct 1-Click Page Jump) */}
      <div className="mb-8 relative z-10 flex items-center justify-start sm:justify-center overflow-x-auto pb-2 -mx-2 px-2 no-scrollbar">
        <div className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-white/90 backdrop-blur-md border border-[#e5e5ea] shadow-xs">
          {categorySlides.map((category, idx) => {
            const isActive = activeSlide === idx;
            const TabIcon = category.Icon;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer shrink-0 ${
                  isActive
                    ? "bg-[#111111] text-white shadow-sm"
                    : "text-[#6e6e73] hover:text-[#111111] hover:bg-black/[0.04]"
                }`}
              >
                <TabIcon className={`w-4 h-4 ${isActive ? "text-[#0071e3]" : "text-[#86868b]"}`} />
                <span>{category.title}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-black/[0.05] text-[#6e6e73]"
                  }`}
                >
                  {category.items.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sliding Viewport for Category Pages */}
      <div
        className="relative z-10 w-full mx-auto"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div className="overflow-hidden w-full">
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] w-full items-start"
            style={{
              transform: `translateX(-${activeSlide * 100}%)`,
            }}
          >
            {categorySlides.map((category, cIdx) => {
              const isActive = activeSlide === cIdx;
              const HeaderIcon = category.Icon;

              return (
                <div
                  key={category.id}
                  className={`w-full shrink-0 transition-opacity duration-500 px-1 ${
                    isActive ? "opacity-100" : "opacity-20 pointer-events-none"
                  }`}
                >
                  {/* Category Banner Card */}
                  <div className="p-5 sm:p-6 rounded-2xl bg-white/90 backdrop-blur-md border border-[#e5e5ea] shadow-xs mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start sm:items-center gap-3.5">
                      <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center shrink-0">
                        <HeaderIcon className="w-6 h-6 text-[#0071e3]" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-xl sm:text-2xl font-bold text-[#111111]">
                            {category.title}
                          </h3>
                          <span
                            className={`text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full border ${category.badgeColor}`}
                          >
                            {category.badge}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#6e6e73]">
                          {category.description}
                        </p>
                      </div>
                    </div>

                    <div className="text-xs font-mono text-[#86868b] sm:text-right shrink-0">
                      Halaman <span className="font-bold text-[#111111]">0{cIdx + 1}</span> dari 0{numSlides}
                    </div>
                  </div>

                  {/* Skills Grid for this Category */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 sm:gap-4">
                    {category.items.map((skillName, sIdx) => {
                      const meta = skillMetaMap[skillName] || {
                        Logo: RestApiLogo,
                        tag: "Technology",
                        dot: "bg-blue-500",
                      };
                      const LogoComponent = meta.Logo;

                      return (
                        <div
                          key={`${category.id}-${skillName}-${sIdx}`}
                          className="p-4 sm:p-5 rounded-2xl border border-[#e5e5ea] bg-white/85 backdrop-blur-md hover:bg-white hover:border-[#0071e3]/40 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg group flex flex-col items-center justify-center text-center cursor-default min-h-[150px]"
                        >
                          {/* Brand logo */}
                          <div className="w-12 h-12 rounded-2xl bg-[#fafafa] group-hover:bg-[#f7fbff] flex items-center justify-center transition-all duration-300 group-hover:scale-110 mb-3 shadow-2xs overflow-hidden border border-black/[0.04]">
                            {meta.image ? (
                              <Image
                                src={meta.image}
                                alt={`${skillName} logo`}
                                width={32}
                                height={32}
                                className="w-8 h-8 object-contain transition-transform duration-300"
                              />
                            ) : (
                              <LogoComponent className="w-8 h-8 transition-transform duration-300" />
                            )}
                          </div>

                          {/* Tech Name */}
                          <h4 className="text-xs sm:text-sm font-semibold text-[#111111] group-hover:text-[#0071e3] transition-colors truncate w-full">
                            {skillName}
                          </h4>

                          {/* Tag Subtitle */}
                          <p className="text-[10px] font-mono text-[#86868b] truncate w-full mt-1">
                            {meta.tag}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Pagination Dot Pills Indicator */}
      <div className="flex items-center justify-center gap-2 mt-8 pt-4">
        {categorySlides.map((category, idx) => (
          <button
            key={`dot-${category.id}`}
            type="button"
            onClick={() => setActiveSlide(idx)}
            aria-label={`Buka slide ${category.title}`}
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              activeSlide === idx
                ? "w-8 h-2.5 bg-[#0071e3]"
                : "w-2.5 h-2.5 bg-[#e5e5ea] hover:bg-slate-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
