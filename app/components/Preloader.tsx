"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { PORTFOLIO_DATA } from "../data/portfolio-data";
import { portfolioEase } from "./motion-ease";

export default function Preloader() {
  const [shouldRender, setShouldRender] = useState(true);
  const overlayRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const counter = countRef.current;
    if (!overlay || !counter) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const progress = { value: 0 };
    const timeline = gsap.timeline({
      onComplete: () => setShouldRender(false),
    });

    timeline
      .to(progress, {
        value: 100,
        duration: 0.72,
        ease: portfolioEase,
        onUpdate: () => {
          counter.textContent = String(Math.round(progress.value)).padStart(
            2,
            "0"
          );
        },
      })
      .to(
        overlay,
        reducedMotion
          ? { opacity: 0, duration: 0.2, ease: "power1.out" }
          : { yPercent: -100, duration: 0.55, ease: portfolioEase }
      );

    return () => {
      timeline.kill();
    };
  }, []);

  if (!shouldRender) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="preloader"
    >
      <span className="preloader-count">
        <span ref={countRef}>00</span>%
      </span>
      <span className="preloader-copy">{PORTFOLIO_DATA.personal.title}</span>
    </div>
  );
}
