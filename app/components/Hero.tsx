
"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolio-data";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./Icons";

export default function Hero() {
  const { personal } = PORTFOLIO_DATA;
  const [firstName, ...remainingName] = personal.name.split(" ");

  const socialLinks = [
    { label: "GitHub", href: personal.github, Icon: GithubIcon },
    { label: "LinkedIn", href: personal.linkedin, Icon: LinkedinIcon },
    { label: "Instagram", href: personal.instagram, Icon: InstagramIcon },
  ];

  const stats = [
    { value: "07+", label: "projects developed" },
    { value: "05+", label: "certifications earned" },
    { value: "30+", label: "bugs identified" },
  ];

  const technologies = [
    "React",
    "Next.js",
    "TypeScript",
    "Laravel",
    "PHP",
    "PostgreSQL",
    "REST API",
    "Manual QA Tester Testing",
  ];

  return (
    <section id="home" className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div data-hero-parallax="copy">
            <p className="hello">Hey there, saya</p>

            <h1 aria-label={personal.name} className="name">
              <span className="l">
                <span>{firstName}</span>
              </span>

              <span className="l b">
                {remainingName.map((word, index) => (
                  <span key={`${word}-${index}`}>
                    {word}&nbsp;
                  </span>
                ))}
              </span>
            </h1>

            <p className="hero-description">
              Saya membangun aplikasi web dengan fokus pada pengalaman
              pengguna, performa, dan kualitas. Dari merancang antarmuka
              hingga memastikan setiap fitur berjalan dengan baik.
            </p>

            <a href="#contact" className="btn">
              <span>Let&apos;s Connect</span>

              <span className="ar" aria-hidden="true">
                <ArrowRight />
                <ArrowRight />
              </span>
            </a>
          </div>

          <div
            data-hero-parallax="photo"
            className="pcard-wrap"
          >
            <div data-hero-photo className="pcard">
              <div className="photo">
                <Image
                  src={personal.avatar || "/salsabila-formal.jpg"}
                  alt={personal.name}
                  fill
                  priority
                  sizes="(max-width: 1279px) 80vw, 390px"
                  className="object-cover object-[50%_18%]"
                />

                <ul className="social">
                  {socialLinks.map(({ label, href, Icon }) => (
                    <li key={label} data-hero-social>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="social-link"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="avail">
                <span>Available for new projects</span>
              </div>
            </div>
          </div>

          <div data-hero-right className="side">
            <p className="side-intro">
              Turning ideas into functional digital experiences.
            </p>

            <h2 className="role">
              Web
              Developer
              <br />
              <span className="g">/ Manual QA Tester </span>
            </h2>

            <div className="stats">
              {stats.map((stat) => (
                <div className="stat" key={stat.label}>
                  <b>{stat.value}</b>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>

            <p className="stat-tech">
              {technologies.join(" · ")}
            </p>

            <a
              href={personal.resumePdf || "/Salsabila%20Anandita%20Putri.pdf"}
              target="_blank"
              rel="noopener noreferrer"
              className="link resume-link"
            >
              Resume / CV
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="scroll-hint" aria-hidden="true">
        <i />
        Scroll to explore
      </div>
    </section>
  );
}
