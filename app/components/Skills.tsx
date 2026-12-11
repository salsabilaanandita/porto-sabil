"use client";

import React from "react";
import Image from "next/image";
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
  QALogo,
  TestScenarioLogo,
  BugReportLogo,
  SystemAnalystLogo,
  PHPLogo,
  CodeIgniterLogo,
  HTML5Logo,
  CSS3Logo,
} from "./BrandLogos";

interface SkillItem {
  name: string;
  Logo: React.ComponentType<{ className?: string }>;
  image?: string;
}

const skillGroups: {
  index: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}[] = [
  {
    index: "01",
    title: "Frontend Development",
    subtitle: "Antarmuka web modern, responsif, dan terstruktur.",
    items: [
      { name: "HTML", Logo: HTML5Logo },
      { name: "CSS", Logo: CSS3Logo },
      { name: "JavaScript", Logo: JavaScriptLogo, image: "/js.png" },
      { name: "TypeScript", Logo: TypeScriptLogo, image: "/ts.png" },
      { name: "React.js", Logo: ReactLogo },
      { name: "Next.js", Logo: NextjsLogo },
      { name: "Tailwind CSS", Logo: TailwindLogo },
      { name: "Bootstrap", Logo: BootstrapLogo },
      { name: "Vue.js", Logo: VueLogo },
    ],
  },
  {
    index: "02",
    title: "Backend & REST API",
    subtitle: "Pengembangan logika server, autentikasi, dan integrasi API.",
    items: [
      { name: "PHP", Logo: PHPLogo },
      { name: "Laravel", Logo: LaravelLogo, image: "/laravel.png" },
      { name: "CodeIgniter", Logo: CodeIgniterLogo },
      { name: "Lumen", Logo: LumenLogo, image: "/lumen.png" },
      { name: "Express.js", Logo: ExpressLogo },
      { name: "Golang", Logo: GoLogo, image: "/golang.png" },
      { name: "REST API", Logo: RestApiLogo },
    ],
  },
  {
    index: "03",
    title: "Database & Persistence",
    subtitle: "Desain skema relasional, kueri SQL, dan manajemen basis data.",
    items: [
      { name: "PostgreSQL", Logo: PostgreSQLLogo, image: "/postgresql.png" },
      { name: "MySQL", Logo: MySQLLogo, image: "/mysql.png" },
      { name: "Neon.tech", Logo: NeonLogo },
      { name: "MongoDB", Logo: MongoDBLogo, image: "/mongodb.png" },
    ],
  },
  {
    index: "04",
    title: "Quality Assurance & Tools",
    subtitle: "Pengujian fungsional, analisis alur sistem, dan kolaborasi kode.",
    items: [
      { name: "Manual Testing", Logo: QALogo },
      { name: "Functional Testing", Logo: QALogo },
      { name: "Test Scenarios", Logo: TestScenarioLogo },
      { name: "Bug Reporting", Logo: BugReportLogo },
      { name: "Postman", Logo: RestApiLogo },
      { name: "System Analysis", Logo: SystemAnalystLogo },
      { name: "Flowcharts & ERD", Logo: SystemAnalystLogo },
      { name: "Git", Logo: GitLogo },
      { name: "GitHub", Logo: GitHubLogo },
      { name: "Vercel", Logo: VercelLogo },
      { name: "Laragon", Logo: LaragonLogo, image: "/laragon.jpg" },
      { name: "VS Code", Logo: VSCodeLogo, image: "/vscode.jpg" },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skill"
      className="py-20 sm:py-28 max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 border-t border-[#E2E8F0]"
    >
      <ScrollReveal direction="up">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F172A] leading-[1.15] max-w-2xl">
            Ekosistem teknologi untuk{" "}
            <span className="text-[#0E1E5B]">pengembangan web</span> &amp;{" "}
            <span className="text-[#4D7D82]">pengujian kualitas</span>.
          </h2>
          <p className="text-xs sm:text-sm text-[#5C677D] max-w-xs leading-relaxed">
            Dikelompokkan berdasarkan peran engineering: frontend, backend, database, hingga QA testing.
          </p>
        </div>
      </ScrollReveal>

      {/* Clean Categorized Typographic Layout */}
      <div className="border-t border-[#E2E8F0]">
        {skillGroups.map((group, gIdx) => (
          <ScrollReveal key={group.index} direction="up" delay={gIdx * 60}>
            <div className="py-8 sm:py-10 border-b border-[#E2E8F0] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              {/* Group Title */}
              <div className="lg:col-span-4 space-y-1.5">
                <span className="text-xs font-mono font-semibold text-[#4D7D82]">
                  {group.index}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A]">
                  {group.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5C677D] leading-relaxed">
                  {group.subtitle}
                </p>
              </div>

              {/* Skills Typographic Chips with Subtle Brand Icon */}
              <div className="lg:col-span-8 flex flex-wrap gap-2.5">
                {group.items.map((item) => {
                  const IconComponent = item.Logo;
                  return (
                    <div
                      key={`${group.index}-${item.name}`}
                      className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#0E1E5B] transition-colors cursor-default group"
                    >
                      <span className="w-5 h-5 flex items-center justify-center shrink-0">
                        {item.image ? (
                          <Image
                            src={item.image}
                            alt={item.name}
                            width={18}
                            height={18}
                            className="w-4.5 h-4.5 object-contain"
                          />
                        ) : (
                          <IconComponent className="w-4.5 h-4.5" />
                        )}
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-[#0F172A] group-hover:text-[#0E1E5B] transition-colors">
                        {item.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
