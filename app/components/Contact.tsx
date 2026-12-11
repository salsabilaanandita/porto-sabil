"use client";

import React, { useState } from "react";
import { Copy, Check, Send, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "./Icons";
import ScrollReveal from "./ScrollReveal";
import { PORTFOLIO_DATA } from "../data/portfolio-data";

const WEB3FORMS_ACCESS_KEY = "89f41349-cbe8-4003-9ac5-f46624a896e1";

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleCopy = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus("sending");
    setErrorMsg("");

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    try {
      const subject = formData.subject.trim() || "Pesan dari Web Portfolio";

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject,
          message: formData.message.trim(),
          from_name: "Web Portfolio",
          replyto: formData.email.trim(),
        }),
        signal: controller.signal,
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || `Error ${res.status}`);
      }

      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error("Web3Forms error:", err);
      const isTimeout = err instanceof DOMException && err.name === "AbortError";
      setErrorMsg(
        isTimeout
          ? "Koneksi terlalu lama. Coba lagi."
          : err instanceof Error
            ? err.message
            : "Terjadi kesalahan saat mengirim pesan."
      );
      setStatus("error");
    } finally {
      clearTimeout(timeout);
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-lg bg-[#F8F9FB] focus:bg-white border border-[#E2E8F0] text-sm text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#0E1E5B] focus:ring-2 focus:ring-[#0E1E5B]/15 transition-all";

  return (
    <section
      id="contact"
      className="bg-[#0E1E5B] text-white py-20 sm:py-28 px-6 sm:px-8 lg:px-12"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Strong Editorial Closing Headline & Links */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <ScrollReveal direction="up">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#8BB4B9] block mb-4">
              Mari Berkolaborasi
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1] text-white mb-6">
              Siap berkontribusi sebagai{" "}
              <span className="text-[#8BB4B9]">Web Developer</span> &amp; QA.
            </h2>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed mb-10">
              Terbuka untuk kesempatan kerja full-time, magang lanjutan, maupun diskusi terkait pengembangan web dan pengujian kualitas perangkat lunak.
            </p>

            {/* Direct Email Row */}
            <div className="py-5 border-y border-white/15 mb-8">
              <span className="text-[11px] font-mono uppercase tracking-wider text-white/60 block mb-1.5">
                Email Langsung
              </span>
              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                  className="text-sm sm:text-base font-medium text-white hover:text-[#8BB4B9] transition-colors truncate"
                >
                  {PORTFOLIO_DATA.personal.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-300" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Channels */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white hover:text-[#0E1E5B] text-xs font-semibold text-white transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={PORTFOLIO_DATA.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white hover:text-[#0E1E5B] text-xs font-semibold text-white transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={PORTFOLIO_DATA.personal.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white hover:text-[#0E1E5B] text-xs font-semibold text-white transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>Instagram</span>
              </a>
            </div>
          </ScrollReveal>
        </div>

        {/* Right: Clean Functional Contact Form */}
        <div className="lg:col-span-7">
          <ScrollReveal direction="up" delay={100}>
            <div className="bg-white text-[#0F172A] rounded-2xl p-6 sm:p-8 shadow-xl">
              <div className="mb-6 pb-4 border-b border-[#E2E8F0]">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A]">
                  Kirim Pesan
                </h3>
                <p className="text-xs sm:text-sm text-[#5C677D] mt-1">
                  Pesan diteruskan langsung ke email pribadi saya.
                </p>
              </div>

              {status === "success" ? (
                <div className="py-12 flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-display text-xl font-bold text-[#0F172A] mb-2">
                    Pesan terkirim
                  </h4>
                  <p className="text-sm text-[#5C677D] max-w-xs mb-6">
                    Terima kasih sudah menghubungi. Saya akan segera membalas pesan Anda.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="text-xs font-semibold text-[#0E1E5B] underline underline-offset-4 cursor-pointer"
                  >
                    Kirim pesan lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {status === "error" && (
                    <div className="p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                      <p className="font-semibold">Gagal mengirim pesan.</p>
                      {errorMsg && <p className="mt-1 font-mono">{errorMsg}</p>}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-mono font-semibold text-[#0F172A] mb-1.5">
                        Nama *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Nama lengkap"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-mono font-semibold text-[#0F172A] mb-1.5">
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="nama@perusahaan.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-mono font-semibold text-[#0F172A] mb-1.5">
                      Subjek
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      placeholder="Peluang kerja / Kolaborasi proyek"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-mono font-semibold text-[#0F172A] mb-1.5">
                      Pesan *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      placeholder="Tulis pesan Anda di sini..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0E1E5B] hover:bg-[#162C7A] text-white text-xs sm:text-sm font-semibold transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      <span>{status === "sending" ? "Mengirim..." : "Kirim Pesan"}</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
