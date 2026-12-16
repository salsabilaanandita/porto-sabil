"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Code2,
  FolderKanban,
  Menu,
  UserRound,
  X,
} from "lucide-react";

const navItems = [
  { label: "About", href: "#about", Icon: UserRound },
  { label: "Skills", href: "#skill", Icon: Code2 },
  { label: "Projects", href: "#project", Icon: FolderKanban },
  { label: "Experience", href: "#experience", Icon: BriefcaseBusiness },
  { label: "Certificates", href: "#education", Icon: Award },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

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
    <>
      <header className={`portfolio-nav${menuOpen ? " menu-open" : ""}`}>
        <a
          className="nav-logo"
          href="#home"
          aria-label="Salsabila — Home"
          onClick={() => setMenuOpen(false)}
        >
          SA<span style={{ color: "var(--lime-dark)" }}>.</span>
        </a>
        <nav
          className="nav-links"
          id="primary-navigation"
          aria-label="Primary section navigation"
        >
          {navItems.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className={activeSection === href.slice(1) ? "on" : ""}
              aria-current={activeSection === href.slice(1) ? "location" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="nav-toggle"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <a
          className={`btn dark sm nav-contact${activeSection === "contact" ? " on" : ""}`}
          href="#contact"
          aria-label="Contact Me"
          aria-current={activeSection === "contact" ? "location" : undefined}
          onClick={() => setMenuOpen(false)}
        >
          <span className="btn-label">Contact Me</span>
          <span className="ar" aria-hidden="true">
            <ArrowRight />
            <ArrowRight />
          </span>
        </a>
      </header>
      <nav className="mobile-nav" aria-label="Mobile section navigation">
        {navItems.map(({ label, href, Icon }) => (
          <a
            key={href}
            href={href}
            aria-label={label}
            title={label}
            aria-current={activeSection === href.slice(1) ? "location" : undefined}
            className={activeSection === href.slice(1) ? "on" : ""}
          >
            <Icon aria-hidden="true" />
          </a>
        ))}
      </nav>
    </>
  );
}
