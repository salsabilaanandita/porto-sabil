"use client";

import TechMarquee from "./BrandLogos";

interface SkillItem {
  name: string;
}

// Hanya bahasa pemrograman, framework, dan tools inti.
// Mau menambah atau menghapus skill? Cukup edit array di bawah.
const skillGroups: {
  index: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}[] = [
  {
    index: "01",
    title: "Frontend",
    subtitle: "Antarmuka web yang responsif dan rapi.",
    items: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "React.js" },
      { name: "Next.js" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    index: "02",
    title: "Backend",
    subtitle: "Logika server, database, dan REST API.",
    items: [
      { name: "PHP" },
      { name: "Laravel" },
      { name: "CodeIgniter" },
      { name: "Golang" },
      { name: "REST API" },
      { name: "PostgreSQL" },
      { name: "MySQL" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skill" className="skills">
      <div className="wrap">
        <div className="sec-h">
          <div>
            <span className="eyebrow">What I work with</span>
            <h2>
              Skills<span className="g">.</span>
            </h2>
          </div>
          <p>Bahasa pemrograman dan tools yang saya pakai untuk membangun web.</p>
        </div>

        <TechMarquee />

        <div className="sk-list">
          {skillGroups.map((group) => (
            <div className="sk-row js-up" key={group.index}>
              <div className="sk-head">
                <span className="sk-no">{group.index}</span>
                <h3>{group.title}</h3>
                <p>{group.subtitle}</p>
              </div>
              <ul className="sk-items">
                {group.items.map(({ name }) => (
                  <li key={`${group.index}-${name}`}>
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <style jsx global>{`
      .sk-row {
        display: grid;
        grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.6fr);
        gap: 48px;
        padding: 48px 0 56px;
      }
      .sk-no {
        display: block;
        font-family: "Inter Tight", sans-serif;
        font-size: 14px;
        font-weight: 600;
        color: var(--mute);
        margin-bottom: 14px;
      }
      .sk-head h3 { font-size: clamp(34px, 3.6vw, 56px); margin-bottom: 14px; }
      .sk-head p { color: #555; max-width: 320px; }

      .sk-items {
        list-style: none;
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 0 32px;
        align-content: start;
      }
      .sk-items li {
        display: flex;
        align-items: center;
        padding: 12px 0;
        font-size: 18px;
        font-weight: 600;
        letter-spacing: -0.01em;
        transition: transform 0.5s var(--ease);
      }
      .sk-items li:hover { transform: translateX(8px); }

      @media (max-width: 1100px) {
        .sk-row { grid-template-columns: 1fr; gap: 28px; }
      }
      @media (max-width: 640px) {
        .sk-items { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 20px; }
        .sk-items li { font-size: 16px; }
      }
      `}</style>
    </section>
  );
}