"use client";

import React, { useEffect, useRef, useState } from "react";

type CursorLabel = "VIEW" | "ADD" | null;

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<CursorLabel>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mqPointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mqPointer.matches || mqMotion.matches) return;

    const enableId = setTimeout(() => setEnabled(true), 0);

    let mouseX = -100;
    let mouseY = -100;
    let currX = -100;
    let currY = -100;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest("[data-cursor]") as HTMLElement | null;
      const mode = cursorEl?.getAttribute("data-cursor");
      if (mode === "add") {
        setLabel("ADD");
      } else if (mode === "view") {
        setLabel("VIEW");
      } else {
        setLabel(null);
      }
    };

    const onMouseLeave = () => {
      mouseX = -100;
      mouseY = -100;
      setLabel(null);
    };

    const tick = () => {
      currX += (mouseX - currX) * 0.22;
      currY += (mouseY - currY) * 0.22;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${currX}px, ${currY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      clearTimeout(enableId);
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full transition-[width,height,background-color,color] duration-200 ease-out ${
        label
          ? "h-12 w-12 bg-[var(--color-accent)] text-[var(--color-accent-ink)] shadow-[var(--shadow-glow-accent)]"
          : "h-3 w-3 bg-[var(--color-accent)] mix-blend-difference"
      }`}
    >
      {label && (
        <span className="font-mono-tag text-[10px] font-bold tracking-widest">
          {label}
        </span>
      )}
    </div>
  );
}
