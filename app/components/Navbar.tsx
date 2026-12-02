"use client";

import React, { useState, useEffect } from "react";
import {
  Home,
  User,
  Code2,
  FolderGit2,
  Image as ImageIcon,
  Briefcase,
  GraduationCap,
  Mail,
  Download,
} from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolio-data";

const navItems = [
  { label: "Beranda", href: "#home", icon: Home },
  { label: "Tentang", href: "#about", icon: User },
  { label: "Keahlian", href: "#skill", icon: Code2 },
  { label: "Proyek", href: "#project", icon: FolderGit2 },
  { label: "Dokumentasi", href: "#gallery", icon: ImageIcon },
  { label: "Pengalaman", href: "#experience", icon: Briefcase },
  { label: "Pendidikan", href: "#education", icon: GraduationCap },
  { label: "Kontak", href: "#contact", icon: Mail },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = navItems.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 200;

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
      {/* ============================================================ */}
      {/* DESKTOP NAVBAR: Floating Top Minimalist Icon Dock (md+)       */}
      {/* ============================================================ */}
      <header className="fixed top-5 inset-x-0 z-50 hidden md:flex justify-center px-4 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/85 backdrop-blur-2xl border border-black/[0.06] shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300 hover:shadow-[0_12px_40px_rgba(0,0,0,0.09)]">
          {/* Brand Name Badge */}
          <a
            href="#home"
            className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-full hover:bg-black/[0.04] transition-colors group cursor-pointer"
          >
            <span className="text-xs font-mono font-bold tracking-tight text-[#111111] group-hover:text-[#0071e3] transition-colors">
              {PORTFOLIO_DATA.personal.name.split(" ")[0].toUpperCase()}
            </span>
          </a>

          {/* Divider */}
          <div className="h-4 w-[1px] bg-[#e5e5ea]" />

          {/* Icon Navigation Items with Tooltip */}
          <nav className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-label={item.label}
                  className={`group relative w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[#111111] text-white shadow-xs scale-105"
                      : "text-[#6e6e73] hover:text-[#111111] hover:bg-black/[0.05]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:scale-110" />

                  {/* Micro Tooltip on Hover */}
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 pointer-events-none px-2 py-0.5 rounded-md bg-[#111111] text-white text-[10px] font-sans opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md z-30">
                    {item.label}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Divider */}
          <div className="h-4 w-[1px] bg-[#e5e5ea]" />

          {/* Resume Download Action */}
          <a
            href={PORTFOLIO_DATA.personal.resumePdf || "/Salsabila%20Anandita%20Putri.pdf"}
            download="Salsabila Anandita Putri.pdf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download Resume"
            className="group relative w-8 h-8 rounded-full flex items-center justify-center text-[#6e6e73] hover:text-[#0071e3] hover:bg-sky-50 transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
            <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 pointer-events-none px-2 py-0.5 rounded-md bg-[#111111] text-white text-[10px] font-sans opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md z-30">
              Resume
            </span>
          </a>
        </div>
      </header>

      {/* ============================================================ */}
      {/* MOBILE NAVBAR: Floating Bottom Icon Dock (Mobile Only)        */}
      {/* ============================================================ */}
      <nav
        aria-label="Navigasi Bawah Mobile"
        className="fixed bottom-4 inset-x-0 z-50 flex md:hidden justify-center px-4 pointer-events-none pb-[env(safe-area-inset-bottom)]"
      >
        <div className="pointer-events-auto flex items-center justify-between gap-1 px-3 py-2 rounded-full bg-white/90 backdrop-blur-2xl border border-black/[0.08] shadow-[0_8px_30px_rgba(0,0,0,0.12)] w-full max-w-sm">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={`mobile-${item.href}`}
                href={item.href}
                aria-label={item.label}
                className={`relative w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 active:scale-90 cursor-pointer ${
                  isActive
                    ? "bg-[#111111] text-white shadow-sm"
                    : "text-[#6e6e73] hover:text-[#111111] hover:bg-black/[0.05]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {isActive && (
                  <span className="absolute -bottom-1 w-1 h-1 rounded-full bg-[#0071e3]" />
                )}
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
