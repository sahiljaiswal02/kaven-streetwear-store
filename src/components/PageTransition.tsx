"use client";

import React from "react";
import { motion } from "framer-motion";

export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "top" }}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[75] bg-[var(--color-ink)] border-b-2 border-[var(--color-accent)]"
      />
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
      >
        {children}
      </motion.div>
    </div>
  );
}
