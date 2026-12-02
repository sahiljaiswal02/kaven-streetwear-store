"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PRELOAD_CRITICAL_IMAGES } from "@/lib/shopImages";

interface PreloaderShutterProps {
  onComplete: () => void;
}

export function PreloaderShutter({ onComplete }: PreloaderShutterProps) {
  const [progress, setProgress] = useState(0);
  const [opening, setOpening] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let active = true;
    let loaded = 0;
    const total = PRELOAD_CRITICAL_IMAGES.length;

    const triggerOpen = () => {
      if (!active) return;
      setProgress(100);
      setTimeout(() => {
        if (!active) return;
        setOpening(true);
        setTimeout(() => {
          if (!active) return;
          setDone(true);
          onComplete();
        }, 820);
      }, 220);
    };

    // Smooth counter tick while preloading scenes 0-1 assets
    const tickInterval = setInterval(() => {
      setProgress((prev) => {
        const target = Math.min(92, Math.round((loaded / total) * 85) + 12);
        if (prev < target) return Math.min(target, prev + 3);
        return prev;
      });
    }, 35);

    Promise.all(
      PRELOAD_CRITICAL_IMAGES.map(
        (src) =>
          new Promise<void>((resolve) => {
            const img = new window.Image();
            img.onload = () => {
              loaded += 1;
              resolve();
            };
            img.onerror = () => {
              loaded += 1;
              resolve();
            };
            img.src = src;
          })
      )
    ).then(() => {
      setTimeout(triggerOpen, 320);
    });

    // Safety fallback timeout in case slow network stalls
    const safety = setTimeout(triggerOpen, 2600);

    return () => {
      active = false;
      clearInterval(tickInterval);
      clearTimeout(safety);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setProgress(100);
    setOpening(true);
    setTimeout(() => {
      setDone(true);
      onComplete();
    }, 620);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleSkip();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (done) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: "0%" }}
        animate={{ y: opening ? "-102%" : "0%" }}
        transition={{ duration: 0.82, ease: [0.77, 0, 0.175, 1] }}
        className="fixed inset-0 z-[85] flex flex-col justify-between overflow-hidden bg-[var(--color-ink)] text-[var(--color-bone)]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(180deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 2px, rgba(0,0,0,0.5) 2px, rgba(0,0,0,0.5) 38px)",
        }}
        role="dialog"
        aria-label="Warehouse loading shutter"
      >
        {/* Top Metal Shutter Header */}
        <div className="flex items-center justify-between border-b border-[var(--color-border)] px-6 py-5 sm:px-10">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[var(--color-accent)] animate-pulse" />
            <span className="font-mono-tag text-[11px] font-bold text-[var(--color-bone-muted)]">
              KAVEN // WAREHOUSE_01 · MERCER ST
            </span>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 py-1.5 font-mono-tag text-[10px] font-bold text-[var(--color-bone)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
          >
            SKIP SHUTTER [ESC]
          </button>
        </div>

        {/* Center Oversized Counter */}
        <div className="flex flex-col items-center justify-center px-6 text-center">
          <p className="font-mono-tag text-[11px] text-[var(--color-concrete)]">
            ROLLING UP GATE // LOADING SCENES 01–02
          </p>
          <div className="mt-2 font-display text-[clamp(5.5rem,20vw,15rem)] leading-[0.88] tracking-tight text-[var(--color-bone)] tabular-nums">
            {String(progress).padStart(3, "0")}
          </div>
          <div className="mt-6 h-[2px] w-full max-w-sm bg-[var(--color-surface-elevated)]">
            <div
              className="h-full bg-[var(--color-accent)] transition-all duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Bottom Metal Shutter Caution Lip */}
        <div>
          <div className="flex items-center justify-between px-6 py-4 sm:px-10 font-mono-tag text-[10px] text-[var(--color-concrete)]">
            <span>CURATED VINTAGE. RAW STREET.</span>
            <span>EST. 2026</span>
          </div>
          <div
            className="h-3 w-full"
            style={{
              backgroundImage:
                "repeating-linear-gradient(-45deg, #D4FF00 0px, #D4FF00 14px, #0A0A0A 14px, #0A0A0A 28px)",
            }}
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
