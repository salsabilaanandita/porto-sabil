"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioEase } from "./motion-ease";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
}

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const offset = {
      up: { x: 0, y: 22 },
      down: { x: 0, y: -22 },
      left: { x: 22, y: 0 },
      right: { x: -22, y: 0 },
      none: { x: 0, y: 0 },
    }[direction];
    if (reducedMotion) {
      offset.x = 0;
      offset.y = 0;
    }

    const context = gsap.context(() => {
      const revealItems = ref.current?.querySelectorAll("[data-reveal-item]");
      const targets = revealItems?.length ? revealItems : ref.current;

      if (!targets) return;

      gsap.fromTo(
        targets,
        { x: offset.x, y: offset.y, opacity: 0 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: reducedMotion ? 0.24 : 0.72,
          delay: delay / 1000,
          stagger: revealItems?.length ? 0.1 : 0,
          ease: portfolioEase,
          scrollTrigger: {
            trigger: ref.current,
            start: "top 88%",
            once: true,
          },
        }
      );
    }, ref);

    return () => context.revert();
  }, [delay, direction]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
