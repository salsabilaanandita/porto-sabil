"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skill" },
  { label: "Projects", href: "#project" },
  { label: "Experience", href: "#experience" },
  { label: "Certificates", href: "#education" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const current = [...navItems]
        .reverse()
        .find(({ href }) => {
          const section = document.querySelector(href);
          return section instanceof HTMLElement && section.getBoundingClientRect().top <= 160;
        });
      const contact = document.querySelector("#contact");
      setActiveSection(
        contact instanceof HTMLElement && contact.getBoundingClientRect().top <= 160
          ? "contact"
          : current?.href.slice(1) ?? "home"
      );
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="portfolio-nav">
      <a className="nav-logo" href="#home" aria-label="Salsabila — Home">
        SA<span style={{ color: "var(--lime-dark)" }}>.</span>
      </a>
      <nav className="nav-links" aria-label="Primary section navigation">
        {navItems.map(({ label, href }) => (
          <a
            key={href}
            href={href}
            className={activeSection === href.slice(1) ? "on" : ""}
            aria-current={activeSection === href.slice(1) ? "location" : undefined}
          >
            {label}
          </a>
        ))}
      </nav>
      <a
        className={`btn dark sm nav-contact${activeSection === "contact" ? " on" : ""}`}
        href="#contact"
        aria-label="Contact Me"
        aria-current={activeSection === "contact" ? "location" : undefined}
      >
        <span className="btn-label">Contact Me</span>
        <span className="ar" aria-hidden="true">
          <ArrowRight />
          <ArrowRight />
        </span>
      </a>
    </header>
  );
}
