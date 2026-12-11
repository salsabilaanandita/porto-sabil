"use client";

import { useEffect, useRef, useState } from "react";
import { Copy, Check } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolio-data";

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const styles = `
/* Mengikuti template: .contact, .big, .c-grid, .foot (aman walau sudah ada di globals) */
.contact{background:var(--dark);color:#fff;padding:60px 0 40px;overflow:hidden}
.contact .eyebrow{color:#aaa}
.contact .big{font-family:'Inter Tight','Manrope',sans-serif;font-weight:700;font-size:clamp(60px,12vw,200px);letter-spacing:-.06em;line-height:.9;margin:20px 0 60px}
.contact .big .l{display:block;overflow:hidden;padding-bottom:.08em}
.contact .big .l span{display:inline-block;transform:translateY(110%);transition:transform 1.3s var(--ease)}
.contact .big .l:nth-child(2) span{transition-delay:.12s}
.contact .big.in .l span{transform:none}
.contact .big em{font-style:normal;color:var(--lime)}

/* Direct email contact */
.c-mid{display:grid;grid-template-columns:1fr;align-items:start}
.c-mail{display:flex;flex-wrap:wrap;align-items:center;gap:12px}
.c-copy{display:inline-flex;align-items:center;gap:8px;height:50px;padding:0 20px;border-radius:999px;border:1px solid #333;background:transparent;color:#fff;font:inherit;font-size:14px;font-weight:600;cursor:pointer;transition:border-color .3s,color .3s}
.c-copy:hover{border-color:var(--lime);color:var(--lime)}
.c-copy svg{width:16px;height:16px}
.c-note{color:#888;margin-top:24px;max-width:420px}

.contact .c-grid{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:40px;border-top:1px solid #333;padding-top:50px;margin-top:80px}
.contact .c-grid h5{font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#888;margin-bottom:18px;font-weight:600}
.contact .c-grid a{display:block;font-size:20px;font-weight:600;margin-bottom:10px;transition:.3s}
.contact .c-grid a:hover{color:var(--lime);transform:translateX(6px)}
.contact .c-grid p{color:#888;margin-top:12px;max-width:340px}
.contact .c-status{font-size:20px;font-weight:600}
.contact .foot{display:flex;justify-content:space-between;gap:20px;margin-top:80px;color:#777;font-size:14px}

@media (max-width:1100px){
  .contact .c-grid{grid-template-columns:1fr}
}
@media (max-width:640px){
  .contact .foot{flex-direction:column}
}
@media (prefers-reduced-motion:reduce){
  .contact .big .l span{transform:none;transition:none}
}
`;

export default function Contact() {
  const { email, github, linkedin, instagram } = PORTFOLIO_DATA.personal;
  const [copied, setCopied] = useState(false);
  const bigRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const heading = bigRef.current;
    if (!heading) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        heading.classList.add("in");
        observer.disconnect();
      }
    }, { rootMargin: "0px 0px -15% 0px" });
    observer.observe(heading);
    return () => observer.disconnect();
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="contact" id="contact">
      <style>{styles}</style>
      <div className="wrap">
        <div className="eyebrow">Contact</div>
        <h2 className="big" ref={bigRef}>
          <span className="l"><span>Let&apos;s Work</span></span>
          <span className="l"><span><em>Together.</em></span></span>
        </h2>

        <div className="c-mid">
          <div>
            <div className="c-mail">
              <a className="btn" href={`mailto:${email}`}>
                {email}
                <span className="ar"><Arrow /><Arrow /></span>
              </a>
              <button type="button" className="c-copy" onClick={handleCopy}>
                {copied ? <><Check /> Tersalin</> : <><Copy /> Salin</>}
              </button>
            </div>
            <p className="c-note">
              Punya alur yang perlu diuji atau ide web yang ingin dibangun? Kirim email langsung
              untuk berdiskusi.
            </p>
          </div>
        </div>

        <div className="c-grid">
          <div>
            <h5>Status</h5>
            <div className="c-status">Available for new projects</div>
            <p>Terbuka untuk posisi Manual QA Tester  atau Junior Web Developer.</p>
          </div>
          <div>
            <h5>Sosial</h5>
            <a href={github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={instagram} target="_blank" rel="noopener noreferrer">Instagram ↗</a>
          </div>
          <div>
            <h5>Menu</h5>
            <a href="#about">About</a>
            <a href="#project">Projects</a>
            <a href="#experience">Experience</a>
          </div>
        </div>

        <div className="foot">
          <span>© {new Date().getFullYear()} Salsabila Anandita Putri</span>
          <span>Bogor, Jawa Barat</span>
        </div>
      </div>
    </section>
  );
}