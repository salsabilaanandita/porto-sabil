
"use client";

import ScrollReveal from "./ScrollReveal";

const aboutStatement =
  "Mengembangkan aplikasi web dengan pendekatan full-stack, mengeksplorasi teknologi, dan memastikan setiap komponen bekerja sebagaimana mestinya.";

const facts = [
  {
    label: "Pendidikan",
    title: "SMK Wikrama Bogor",
    text: "Pengembangan Perangkat Lunak dan Gim, lulus 2026.",
  },
  {
    label: "Pengalaman",
    title: "Junior Web Developer & Manual QA Tester",
    text: "6 bulan pengalaman di PT. Mede Media Softika dalam pengujian aplikasi, analisis sistem, dan web development.",
  },
  {
    label: "Fokus",
    title: "Web Developer / Manual QA Tester",
    text: "Full-stack development, Next.js, React, TypeScript, Laravel, PHP, dan PostgreSQL.",
  },
];

export default function About() {
  return (
    <section id="about" className="about">
      <div className="wrap">
        <ScrollReveal>
          <span className="eyebrow">A little about me</span>

          <p className="about-t">
            {aboutStatement}
          </p>
        </ScrollReveal>

        <div className="ab-facts">
          {facts.map((fact, index) => (
            <ScrollReveal key={fact.label} delay={index * 70}>
              <div className="ab-fact">
                <span className="ab-label">
                  {fact.label}
                </span>

                <h3>{fact.title}</h3>

                <p>{fact.text}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .about .about-t {
          font-size: clamp(28px, 3.4vw, 50px);
          max-width: 1000px;
        }

        .ab-facts {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 0 40px;
          margin-top: 90px;
        }

        .ab-fact {
          border: none;
          padding: 0;
        }

        .ab-label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--mute);
          margin-bottom: 16px;
        }

        .ab-fact h3 {
          font-size: clamp(26px, 2.4vw, 36px);
          margin-bottom: 12px;
        }

        .ab-fact p {
          color: #555;
          max-width: 340px;
          line-height: 1.7;
        }

        @media (max-width: 900px) {
          .ab-facts {
            grid-template-columns: 1fr;
            gap: 36px;
            margin-top: 60px;
          }
        }
      `}</style>
    </section>
  );
}
