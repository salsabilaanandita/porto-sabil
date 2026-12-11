"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { ExternalLink, X, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { PORTFOLIO_DATA, Certification } from "../data/portfolio-data";

const CertificatePdfViewer = dynamic(() => import("./CertificatePdfViewer"), {
  ssr: false,
  loading: () => (
    <div className="p-10 text-center text-sm text-[#5C677D]">
      Memuat sertifikat...
    </div>
  ),
});

export default function Education() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const ITEMS_PER_PAGE = 5;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const totalPages = Math.ceil(PORTFOLIO_DATA.certifications.length / ITEMS_PER_PAGE);
  const paginatedCerts = PORTFOLIO_DATA.certifications.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE + 1;
  const endIndex = Math.min(currentPage * ITEMS_PER_PAGE, PORTFOLIO_DATA.certifications.length);

  return (
    <section
      id="education"
      className="py-20 sm:py-28 max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 border-t border-[#E2E8F0]"
    >
      <ScrollReveal direction="up">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F172A] leading-[1.15] max-w-2xl">
            Pendidikan formal &amp;{" "}
            <span className="text-[#0E1E5B]">sertifikasi kompetensi</span>.
          </h2>
          <p className="text-xs sm:text-sm text-[#5C677D] max-w-xs leading-relaxed">
            Latar belakang akademik rekayasa perangkat lunak serta kredensial terverifikasi.
          </p>
        </div>
      </ScrollReveal>

      {/* Formal Education */}
      <div className="border-t border-[#E2E8F0] mb-16">
        {PORTFOLIO_DATA.education.map((edu) => (
          <div
            key={edu.id}
            className="py-8 border-b border-[#E2E8F0] grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            <div className="lg:col-span-4 space-y-1">
              <span className="text-xs font-mono font-semibold text-[#4D7D82] block">
                {edu.period}
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A]">
                {edu.institution}
              </h3>
            </div>

            <div className="lg:col-span-8 space-y-2">
              <p className="text-sm sm:text-base font-semibold text-[#0E1E5B]">
                {edu.degree}
              </p>
              <p className="text-xs sm:text-sm text-[#5C677D] leading-relaxed">
                {edu.details}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Verified Certifications List */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-[#5C677D]">
          Sertifikasi Terverifikasi ({PORTFOLIO_DATA.certifications.length})
        </h3>
        <span className="text-xs font-mono text-[#94A3B8]">
          Klik item untuk pratinjau PDF
        </span>
      </div>

      <div className="border-t border-[#E2E8F0]">
        {paginatedCerts.map((cert, idx) => {
          const globalIdx = (currentPage - 1) * ITEMS_PER_PAGE + idx;
          const numberString = globalIdx + 1 < 10 ? `0${globalIdx + 1}` : `${globalIdx + 1}`;
          return (
            <div
              key={`${cert.id}-${globalIdx}`}
              onClick={() => setSelectedCert(cert)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedCert(cert);
                }
              }}
              className="py-5 border-b border-[#E2E8F0] grid grid-cols-1 lg:grid-cols-12 gap-4 items-center hover:bg-white/80 px-2 -mx-2 rounded-lg transition-colors cursor-pointer group"
            >
              <div className="lg:col-span-3 flex items-center gap-3">
                <span className="text-xs font-mono font-semibold text-[#4D7D82] w-6">
                  {numberString}
                </span>
                <div>
                  <span className="text-xs font-medium text-[#0F172A] block">
                    {cert.issuer}
                  </span>
                  <span className="text-[11px] font-mono text-[#5C677D]">
                    {cert.year}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <h4 className="font-display text-base sm:text-lg font-bold text-[#0F172A] group-hover:text-[#0E1E5B] transition-colors">
                  {cert.name}
                </h4>
                <span className="text-[11px] font-mono text-[#5C677D]">
                  ID: {cert.credentialId}
                </span>
              </div>

              <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-3">
                <div className="flex flex-wrap gap-1 lg:hidden">
                  {cert.skills.slice(0, 2).map((skill) => (
                    <span
                      key={skill}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#EFF2F6] text-[#334155]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0E1E5B] group-hover:text-[#4D7D82] transition-colors shrink-0">
                  <Eye className="w-3.5 h-3.5" />
                  <span>Pratinjau</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8">
          <div className="text-xs font-mono text-[#5C677D]">
            Menampilkan <span className="font-semibold text-[#0F172A]">{startIndex}–{endIndex}</span> dari{" "}
            <span className="font-semibold text-[#0F172A]">{PORTFOLIO_DATA.certifications.length}</span> sertifikat
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              aria-label="Halaman sebelumnya"
              className="w-8 h-8 rounded-lg border border-[#E2E8F0] bg-white hover:border-[#0E1E5B] disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center cursor-pointer text-[#0F172A]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
              const isActive = pageNum === currentPage;
              return (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-8 h-8 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#0E1E5B] text-white"
                      : "border border-[#E2E8F0] bg-white text-[#5C677D] hover:text-[#0F172A]"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              aria-label="Halaman selanjutnya"
              className="w-8 h-8 rounded-lg border border-[#E2E8F0] bg-white hover:border-[#0E1E5B] disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center cursor-pointer text-[#0F172A]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Certificate Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 bg-[#0F172A]/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-[#E2E8F0] shadow-2xl p-6 sm:p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCert(null)}
              aria-label="Tutup modal"
              className="absolute top-5 right-5 p-2 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0F172A] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="mb-6 pr-10">
              <span className="text-xs font-mono uppercase tracking-wider text-[#4D7D82] font-semibold block mb-1">
                {selectedCert.issuer} · {selectedCert.year}
              </span>
              <h3 className="font-display text-2xl font-bold text-[#0F172A]">
                {selectedCert.name}
              </h3>
              <p className="text-xs font-mono text-[#5C677D] mt-1">
                Credential ID: {selectedCert.credentialId}
              </p>
            </div>

            <div className="w-full rounded-xl overflow-hidden bg-[#F1F5F9] border border-[#E2E8F0] mb-6">
              {selectedCert.pdfUrl ? (
                <CertificatePdfViewer file={selectedCert.pdfUrl} />
              ) : (
                <div className="relative aspect-16/10">
                  <Image
                    src={selectedCert.image}
                    alt={selectedCert.name}
                    fill
                    sizes="650px"
                    className="object-cover"
                  />
                </div>
              )}
            </div>

            <div className="space-y-4 mb-6">
              <p className="text-sm text-[#334155] leading-relaxed">
                {selectedCert.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {selectedCert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-mono px-2.5 py-1 rounded bg-[#EFF2F6] text-[#0F172A]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-[#E2E8F0]">
              {selectedCert.pdfUrl ? (
                <a
                  href={selectedCert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8F9FB] hover:border-[#0E1E5B] text-xs font-semibold text-[#0F172A] transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#0E1E5B]" />
                  <span>Buka Dokumen PDF</span>
                </a>
              ) : (
                <div />
              )}

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="px-4 py-2 rounded-lg border border-[#E2E8F0] text-xs font-medium text-[#5C677D] hover:text-[#0F172A] cursor-pointer"
                >
                  Tutup
                </button>
                {selectedCert.verifyUrl && (
                  <a
                    href={selectedCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#0E1E5B] text-white text-xs font-semibold hover:bg-[#162C7A] transition-colors"
                  >
                    <span>Verifikasi Kredensial</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
