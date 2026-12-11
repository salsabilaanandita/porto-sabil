import React from "react";
import ScrollReveal from "./ScrollReveal";
import { PORTFOLIO_DATA } from "../data/portfolio-data";

export default function Experience() {
  return (
    <section id="experience" className="exp">
      <div className="wrap">
        <div className="exp-grid">
          <aside className="sticky">
            <ScrollReveal direction="up">
              <span className="eyebrow">Experience</span>
              <h2>
                Work<span className="g">.</span>
              </h2>
              <p>PKL 6 bulan di bidang Manual QA Tester, analisis sistem, dan web development.</p>
            </ScrollReveal>
          </aside>

          <div className="tl">
            <span className="prog" aria-hidden="true" />
            {PORTFOLIO_DATA.experiences.map((exp, index) => (
              <article key={exp.id} className={`ex${index === 0 ? " in" : ""}`}>
                <p className="when">
                  {exp.period}
                  {exp.duration ? ` · ${exp.duration}` : ""}
                </p>
                <h3>{exp.role}</h3>
                <p className="at">{exp.company}</p>
                <ul>
                  {exp.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
