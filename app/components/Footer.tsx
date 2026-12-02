"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolio-data";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#e5e5ea]/80 pt-12 pb-28 sm:pb-14 px-6 sm:px-8 lg:px-12 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-[#86868b]">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-[#111111]">{PORTFOLIO_DATA.personal.name}</span>
          <span>© {new Date().getFullYear()} · Hak cipta dilindungi.</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <a href="#home" className="hover:text-[#111111] transition-colors">
            Beranda
          </a>
          <a href="#about" className="hover:text-[#111111] transition-colors">
            Tentang
          </a>
          <a href="#project" className="hover:text-[#111111] transition-colors">
            Proyek
          </a>
          <a
            href={PORTFOLIO_DATA.personal.resumePdf || "/Salsabila%20Anandita%20Putri.pdf"}
            download="Salsabila Anandita Putri.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0071e3] font-medium transition-colors"
          >
            Resume (PDF)
          </a>
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex items-center gap-1.5 hover:text-[#111111] transition-colors cursor-pointer"
          >
            <span>Kembali ke atas</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
