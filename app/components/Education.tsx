
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import ScrollReveal from "./ScrollReveal";
import { PORTFOLIO_DATA } from "../data/portfolio-data";

const Arrow = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const styles = `
/* Certificate Accordion */
.cx-row {
  display: flex;
  gap: 14px;
  height: 440px;
  margin-top: 28px;
  overflow-x: auto;
  scrollbar-width: none;
}

.cx-row::-webkit-scrollbar {
  display: none;
}

.cx {
  position: relative;
  flex: 1 1 0;
  min-width: 150px;
  border-radius: 30px;
  background: #222;
  overflow: hidden;
  transition:
    flex-grow .8s var(--ease),
    min-width .8s var(--ease),
    background .4s;
}

.cx:not(.on):hover {
  background: #2b2b2b;
}

.cx.on {
  flex-grow: 7;
  min-width: min(960px, 86vw);
}

/* Closed Panel */
.cx-head {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 26px 22px;
  border: 0;
  background: none;
  color: #fff;
  text-align: left;
  font: inherit;
  cursor: pointer;
  transition: opacity .3s;
}

.cx-head .n {
  font-family: 'Inter Tight', 'Manrope', sans-serif;
  font-weight: 600;
  color: #777;
}

.cx-head .t small {
  display: block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: #888;
  margin-bottom: 10px;
}

.cx-head .t b {
  font-family: 'Inter Tight', 'Manrope', sans-serif;
  font-size: 20px;
  line-height: 1.15;
  letter-spacing: -.03em;
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.cx-head:focus-visible {
  outline: 2px solid var(--lime);
  outline-offset: -4px;
  border-radius: 30px;
}

.cx.on .cx-head {
  opacity: 0;
  pointer-events: none;
}

/* Open Panel */
.cx-body {
  position: absolute;
  inset: 0;
  display: flex;
  gap: 30px;
  padding: 16px;
  opacity: 0;
  pointer-events: none;
  transition: opacity .3s;
}

.cx.on .cx-body {
  opacity: 1;
  pointer-events: auto;
  transition-delay: .25s;
}

/* Certificate Image */
.cx-img {
  position: relative;
  height: 100%;
  aspect-ratio: 4 / 2.9;
  flex: none;
  border-radius: 20px;
  overflow: hidden;
  background: #1a1a1a;
  transform: scale(.96);
  transition: transform .8s var(--ease);
}

.cx.on .cx-img {
  transform: none;
}

.cx-img img {
  object-fit: contain;
}

/* Certificate Details */
.cx-detail {
  flex: 1;
  min-width: 260px;
  display: flex;
  flex-direction: column;
  padding: 14px 18px 10px 0;
  opacity: 0;
  transform: translateX(-36px);
  transition:
    opacity .5s,
    transform .8s var(--ease);
}

.cx.on .cx-detail {
  opacity: 1;
  transform: none;
  transition-delay: .4s;
}

.cx-detail .meta {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: #888;
}

.cx-detail h4 {
  font-family: 'Inter Tight', 'Manrope', sans-serif;
  font-size: clamp(24px, 2.2vw, 32px);
  line-height: 1.05;
  letter-spacing: -.04em;
  margin: 14px 0 8px;
}

.cx-detail .id {
  font-size: 13px;
  color: #777;
  margin-bottom: 16px;
  word-break: break-all;
}

.cx-detail .desc {
  color: #aaa;
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 18px;
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Skills */
.cx-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: auto;
}

.cx-skills span {
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid #3a3a3a;
  font-size: 12px;
  font-weight: 600;
  color: #ddd;
}

/* Actions */
.cx-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
  padding-top: 20px;
}

.cx-actions .link {
  border-color: #fff;
  color: #fff;
  font-size: 14px;
}

/* Tablet & Mobile */
@media (max-width: 900px) {
  .cx-row {
    flex-direction: column;
    height: auto;
    overflow: visible;
  }

  .cx {
    flex: none;
    min-width: 0;
    height: 84px;
  }

  .cx.on {
    min-width: 0;
    height: auto;
  }

  .cx-head {
    justify-content: center;
    padding: 0 22px;
  }

  .cx-head .n {
    display: none;
  }

  .cx-head .t b {
    font-size: 17px;
    -webkit-line-clamp: 1;
  }

  .cx-head .t small {
    margin-bottom: 4px;
  }

  .cx-body {
    position: relative;
    flex-direction: column;
    gap: 18px;
  }

  .cx:not(.on) .cx-body {
    display: none;
  }

  .cx-img {
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 2.9;
  }

  .cx-detail {
    min-width: 0;
    padding: 0 8px 8px;
  }
}

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  .cx,
  .cx-img,
  .cx-detail,
  .cx-body,
  .cx-head {
    transition: none !important;
  }
}
`;

export default function Education() {
  const certs = PORTFOLIO_DATA.certifications;
  const [active, setActive] = useState(0);
  const rowRef = useRef<HTMLDivElement>(null);

  const open = (i: number) => {
    setActive(i);

    const el = rowRef.current?.children[i] as
      | HTMLElement
      | undefined;

    setTimeout(() => {
      el?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "nearest",
      });
    }, 300);
  };

  return (
    <section id="education" className="cert">
      <style>{styles}</style>

      <div className="wrap">
        {/* Section Heading */}
        <ScrollReveal direction="up">
          <div className="sec-h">
            <div>
              <span className="eyebrow">
                Learning in progress
              </span>

              <h2>
                Education
                <span className="g"> &amp; </span>
                Certificates
              </h2>
            </div>

            <p>
              Rekayasa perangkat lunak di SMK Wikrama Bogor,
              dilengkapi sertifikasi kompetensi yang saya peroleh.
            </p>
          </div>
        </ScrollReveal>

        {/* Education Records */}
        <ScrollReveal direction="up">
          <div className="education-records">
            {PORTFOLIO_DATA.education.map((edu) => (
              <div
                key={edu.id}
                data-reveal-item
                className="education-record"
              >
                <span>{edu.period}</span>

                <div>
                  <h3>{edu.institution}</h3>
                  <b>{edu.degree}</b>
                  <p>{edu.details}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Certificate Heading */}
        <div className="cert-heading">
          <h3>Sertifikasi ({certs.length})</h3>
          <span>Klik sertifikat untuk melihat detailnya</span>
        </div>

        {/* Certificate Accordion */}
        <div className="cx-row" ref={rowRef}>
          {certs.map((cert, i) => {
            const on = active === i;
            const bodyId = `cert-${cert.id}-${i}`;

            return (
              <div
                className={`cx${on ? " on" : ""}`}
                key={bodyId}
              >
                {/* Closed Panel */}
                <button
                  type="button"
                  className="cx-head"
                  aria-expanded={on}
                  aria-controls={bodyId}
                  onClick={() => open(i)}
                  tabIndex={on ? -1 : 0}
                >
                  <span className="n">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span className="t">
                    <small>{cert.issuer}</small>
                    <b>{cert.name}</b>
                  </span>
                </button>

                {/* Open Panel */}
                <div
                  className="cx-body"
                  id={bodyId}
                  aria-hidden={!on}
                >
                  <div className="cx-img">
                    <Image
                      src={cert.image}
                      alt={`Sertifikat ${cert.name}`}
                      fill
                      sizes="(max-width: 900px) 90vw, 560px"
                      priority={i === 0}
                    />
                  </div>

                  <div className="cx-detail">
                    <span className="meta">
                      {cert.issuer} ({cert.year})
                    </span>

                    <h4>{cert.name}</h4>

                    {cert.credentialId && (
                      <p className="id">
                        Credential ID: {cert.credentialId}
                      </p>
                    )}

                    {cert.description && (
                      <p className="desc">
                        {cert.description}
                      </p>
                    )}

                    {cert.skills?.length ? (
                      <div className="cx-skills">
                        {cert.skills.map((skill) => (
                          <span key={skill}>{skill}</span>
                        ))}
                      </div>
                    ) : null}

                    <div className="cx-actions">
                      {cert.verifyUrl && (
                        <a
                          className="btn sm"
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={on ? 0 : -1}
                        >
                          Verifikasi

                          <span className="ar">
                            <Arrow />
                            <Arrow />
                          </span>
                        </a>
                      )}

                      {cert.pdfUrl && (
                        <a
                          className="link"
                          href={cert.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={on ? 0 : -1}
                        >
                          Buka PDF ↗
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
