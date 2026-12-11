"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "./Icons";
import { PORTFOLIO_DATA } from "../data/portfolio-data";

type FilterType = "all" | "fullstack" | "frontend";

// "MEDORA — Healthcare, Made More Human" -> nama + tagline
function splitTitle(title: string) {
  const [name, ...rest] = title.split(/\s+[—–-]\s+/);
  return { name, tagline: rest.join(" — ") };
}

export default function Projects() {
  const [filter, setFilter] = React.useState<FilterType>("all");
  const total = PORTFOLIO_DATA.projects.length;

  const filteredProjects = PORTFOLIO_DATA.projects.filter((project) => {
    if (filter === "all") return true;
    const isFrontend = project.role.toLowerCase().includes("frontend");
    return filter === "frontend" ? isFrontend : !isFrontend;
  });

  const filters: { id: FilterType; label: string }[] = [
    { id: "all", label: `All ${total}` },
    { id: "fullstack", label: "Full-stack & API" },
    { id: "frontend", label: "Frontend" },
  ];

  return (
    <section id="project" className="projects">
      <div className="wrap">
        <div className="sec-h">
          <div>
            <span className="eyebrow">Selected work</span>
            <h2>
              Projects<span className="g">.</span>
            </h2>
          </div>
          <p>{total} proyek untuk belajar membangun, menguji, dan menyelesaikan masalah yang nyata.</p>
        </div>

        <div className="project-filters" role="group" aria-label="Filter project">
          {filters.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
              className={`project-filter${filter === id ? " active" : ""}`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="pr-stack">
          {filteredProjects.map((project, index) => {
            const { name, tagline } = splitTitle(project.title);
            const stack = (project.stack || project.tags).slice(0, 5);
            return (
              <article
                className="pr-card"
                key={project.id}
                style={{ "--top": `${110 + Math.min(index, 6) * 14}px` } as React.CSSProperties}
              >
                <a
                  className="pr-shot"
                  href={project.liveUrl || project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Buka ${name}`}
                >
                  <Image
                    src={project.image}
                    alt={`Tampilan ${name}`}
                    fill
                    sizes="(max-width: 900px) 90vw, 55vw"
                    className="pr-img"
                  />
                  <span className="pr-arrow" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                </a>

                <div className="pr-info">
                  <div className="pr-meta">
                    <span>
                      {String(index + 1).padStart(2, "0")} / {String(filteredProjects.length).padStart(2, "0")}
                    </span>
                    <span>
                      {project.category} · {project.year}
                    </span>
                  </div>

                  <div className="pr-body">
                    <h3>{name}</h3>
                    {tagline && <p className="pr-tagline">{tagline}</p>}
                    <p className="pr-desc">{project.shortDesc}</p>
                    <p className="pr-role">{project.role}</p>
                  </div>

                  <div className="pr-foot">
                    <div className="pr-tags">
                      {stack.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      {project.liveUrl && (
                        <a className="btn dark sm" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          Live demo{" "}
                          <span className="ar">
                            <ExternalLink />
                            <ExternalLink />
                          </span>
                        </a>
                      )}
                      <a className="link" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <GithubIcon className="h-4 w-4" /> GitHub <ArrowUpRight size={16} />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <style jsx global>{`
        .pr-stack {
          position: relative;
          padding-bottom: 20px;
        }
        .pr-card {
          position: sticky;
          top: var(--top, 110px);
          margin-bottom: 28px;
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
          min-height: 440px;
          background: var(--card, #fff);
          border: 1px solid var(--line);
          border-radius: 36px;
          box-shadow: 0 30px 70px -45px rgba(0, 0, 0, 0.3);
          overflow: hidden;
        }
        /* Gambar mengisi tinggi kartu, jadi selalu sejajar dengan teks. */
        .pr-shot {
          position: relative;
          display: block;
          margin: 16px 0 16px 16px;
          min-height: 320px;
          border-radius: 24px;
          overflow: hidden;
          background: #eceae4;
        }
        .pr-img {
          object-fit: cover;
          object-position: top center;
          transition: transform 1.1s var(--ease);
        }
        .pr-shot:hover .pr-img {
          transform: scale(1.05);
        }
        .pr-arrow {
          position: absolute;
          top: 16px;
          right: 16px;
          width: 46px;
          height: 46px;
          border-radius: 50%;
          background: #fff;
          color: #111;
          display: grid;
          place-items: center;
          transition: transform 0.5s var(--ease), background 0.3s;
        }
        .pr-arrow svg {
          width: 20px;
          height: 20px;
        }
        .pr-shot:hover .pr-arrow {
          background: var(--lime);
          transform: rotate(45deg);
        }
        .pr-info {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 28px;
          padding: 34px 40px 36px;
          min-width: 0;
        }
        .pr-meta {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          font-size: 13px;
          font-weight: 600;
          color: var(--mute);
        }
        .pr-body h3 {
          font-size: clamp(32px, 3.2vw, 48px);
          margin-bottom: 10px;
        }
        .pr-tagline {
          font-weight: 600;
          color: #444;
          margin-bottom: 14px;
        }
        .pr-desc {
          color: #555;
          max-width: 440px;
        }
        .pr-role {
          margin-top: 16px;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--mute);
        }
        .pr-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 22px;
        }
        .pr-tags span {
          padding: 6px 13px;
          border-radius: 999px;
          border: 1px solid var(--line);
          font-size: 13px;
          font-weight: 600;
        }
        .pr-foot .project-links {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 22px;
        }
        .pr-foot .link svg {
          flex: none;
        }

        @media (max-width: 900px) {
          .pr-card {
            position: relative;
            top: auto;
            grid-template-columns: 1fr;
            min-height: 0;
          }
          .pr-shot {
            margin: 12px 12px 0;
            min-height: 0;
            aspect-ratio: 16 / 10;
          }
          .pr-info {
            padding: 26px 24px 28px;
          }
        }
      `}</style>
    </section>
  );
}