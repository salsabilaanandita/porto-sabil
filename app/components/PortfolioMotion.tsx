"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { portfolioEase } from "./motion-ease";

gsap.registerPlugin(ScrollTrigger);

export default function PortfolioMotion() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const lenis = reducedMotion
      ? null
      : new Lenis({
          anchors: true,
          duration: 1.05,
          smoothWheel: true,
        });
    const syncScroll = () => ScrollTrigger.update();
    const raf = (time: number) => lenis?.raf(time * 1000);

    if (lenis) {
      lenis.on("scroll", syncScroll);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }

    const context = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: portfolioEase } });

      intro
        .fromTo(
          ".name .l",
          reducedMotion ? { opacity: 0 } : { yPercent: 115 },
          reducedMotion
            ? { opacity: 1, duration: 0.24, stagger: 0.06 }
            : { yPercent: 0, duration: 0.9, stagger: 0.12 },
          0.08
        )
        .fromTo(
          "[data-hero-photo]",
          reducedMotion
            ? { opacity: 0 }
            : { y: 30, scale: 0.94, opacity: 0 },
          reducedMotion
            ? { opacity: 1, duration: 0.3 }
            : { y: 0, scale: 1, opacity: 1, duration: 1.05 },
          0.15
        )
        .fromTo(
          "[data-hero-social]",
          reducedMotion ? { opacity: 0 } : { y: 12, opacity: 0 },
          reducedMotion
            ? { opacity: 1, duration: 0.2, stagger: 0.04 }
            : { y: 0, opacity: 1, duration: 0.45, stagger: 0.07 },
          0.55
        )
        .fromTo(
          "[data-hero-right]",
          reducedMotion ? { opacity: 0 } : { y: 18, opacity: 0 },
          reducedMotion
            ? { opacity: 1, duration: 0.24 }
            : { y: 0, opacity: 1, duration: 0.7 },
          0.3
        );

      if (!reducedMotion) {
        gsap.to("[data-hero-parallax='copy']", {
          y: -22,
          ease: "none",
          scrollTrigger: {
            trigger: "#home",
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });

        gsap.to("[data-hero-parallax='photo']", {
          y: 28,
          ease: "none",
          scrollTrigger: {
            trigger: "#home",
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      }

      gsap.utils
        .toArray<HTMLElement>(".sk, .ex, .js-up, section .sec-h")
        .forEach((item) => {
          gsap.fromTo(
            item,
            reducedMotion ? { opacity: 0 } : { y: 24, opacity: 0 },
            {
              ...(reducedMotion ? {} : { y: 0 }),
              opacity: 1,
              duration: reducedMotion ? 0.24 : 0.75,
              ease: portfolioEase,
              scrollTrigger: { trigger: item, start: "top 88%", once: true },
            }
          );
        });

      gsap.fromTo(
        ".pr-card",
        reducedMotion ? { opacity: 0 } : { y: 24, opacity: 0 },
        {
          ...(reducedMotion ? {} : { y: 0 }),
          opacity: 1,
          duration: reducedMotion ? 0.24 : 0.75,
          stagger: reducedMotion ? 0.03 : 0.08,
          ease: portfolioEase,
          scrollTrigger: { trigger: ".pr-stack", start: "top 85%", once: true },
        }
      );

      if (reducedMotion) {
        gsap.set(".tl .prog", { scaleY: 1 });
      } else {
        gsap.fromTo(
          ".tl .prog",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".tl",
              start: "top 75%",
              end: "bottom 70%",
              scrub: 0.8,
            },
          },
        );
      }

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((element) => {
        const target = Number(element.dataset.count);
        if (!Number.isFinite(target)) return;

        const count = { value: 0 };
        const digits = Number(element.dataset.countDigits) || 0;
        const suffix = element.dataset.countSuffix ?? "";

        gsap.to(count, {
          value: target,
          duration: reducedMotion ? 0.5 : 1.1,
          ease: portfolioEase,
          scrollTrigger: {
            trigger: "#home",
            start: "top 80%",
            once: true,
          },
          onUpdate: () => {
            element.textContent =
              `${Math.floor(count.value).toString().padStart(digits, "0")}${suffix}`;
          },
        });
      });

      ScrollTrigger.refresh();
    });

    return () => {
      context.revert();
      if (lenis) {
        lenis.destroy();
        gsap.ticker.remove(raf);
      }
    };
  }, []);

  return null;
}
