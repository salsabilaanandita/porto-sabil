"use client";

import React, { useState, useEffect } from "react";
import {
  Home,
  User,
  Briefcase,
  FolderGit2,
  Code2,
  GraduationCap,
  Mail,
  ArrowUpRight,
} from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolio-data";

const navItems = [
  { label: "Home", href: "#home", icon: Home },
  { label: "About", href: "#about", icon: User },
  { label: "Experience", href: "#experience", icon: Briefcase },
  { label: "Projects", href: "#project", icon: FolderGit2 },
  { label: "Skills", href: "#skill", icon: Code2 },
  { label: "Education", href: "#education", icon: GraduationCap },
  { label: "Contact", href: "#contact", icon: Mail },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = navItems.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 220;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && scrollPosition >= el.offsetTop) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Compact Minimalist Top Brand Bar */}
      <header className="sticky top-0 z-40 w-full bg-[#F8F9FB]/90 backdrop-blur-md border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
          <a
            href="#home"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E1E5B] rounded-md"
          >
            <span className="w-7 h-7 rounded-md bg-[#0E1E5B] text-white font-display font-bold text-xs flex items-center justify-center tracking-tight">
              SA
            </span>
            <div className="flex flex-col">
              <span className="text-xs sm:text-sm font-semibold tracking-tight text-[#0F172A] group-hover:text-[#0E1E5B] transition-colors">
                {PORTFOLIO_DATA.personal.name}
              </span>
              <span className="text-[11px] font-mono text-[#5C677D] hidden sm:block">
                Junior Web Developer · Quality Assurance
              </span>
            </div>
          </a>

          <div className="flex items-center gap-3 sm:gap-5">
            <a
              href={PORTFOLIO_DATA.personal.resumePdf || "/Salsabila%20Anandita%20Putri.pdf"}
              download="Salsabila Anandita Putri.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#5C677D] hover:text-[#0E1E5B] transition-colors"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#0E1E5B] hover:bg-[#162C7A] text-white text-xs font-medium transition-colors"
            >
              <span>Contact Me</span>
            </a>
          </div>
        </div>
      </header>

      {/* Signature Deep Navy Floating Bottom Navigation Dock (inspired by reference video) */}
      <nav
        aria-label="Primary section navigation"
        className="fixed bottom-4 sm:bottom-6 inset-x-0 z-50 flex justify-center px-4 pointer-events-none pb-[env(safe-area-inset-bottom)]"
      >
        <div className="pointer-events-auto flex items-center gap-1 sm:gap-1.5 px-2.5 py-2 rounded-2xl bg-[#0E1E5B] shadow-[0_12px_32px_rgba(14,30,91,0.28)] border border-white/10">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-label={item.label}
                aria-current={isActive ? "page" : undefined}
                className={`group relative w-10 h-10 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center transition-all duration-200 ${
                  isActive
                    ? "bg-white text-[#0E1E5B] shadow-xs"
                    : "text-white/70 hover:text-white hover:bg-white/10"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden md:block absolute -top-9 left-1/2 -translate-x-1/2 pointer-events-none px-2.5 py-1 rounded-md bg-[#0F172A] text-white text-[11px] font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
                  {item.label}
                </span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
