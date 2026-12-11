"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!pointer.matches) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    const handlePointerMove = (event: PointerEvent) => {
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
      cursor.classList.add("is-visible");

      const target = event.target;
      cursor.classList.toggle(
        "big-c",
        target instanceof Element &&
          Boolean(target.closest("a, button, [role='button']"))
      );
    };

    const hideCursor = () => cursor.classList.remove("is-visible", "is-active");

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("blur", hideCursor);

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("blur", hideCursor);
    };
  }, []);

  return <span ref={cursorRef} className="cur" aria-hidden="true" />;
}
