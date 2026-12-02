"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, X, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS, CATEGORIES } from "@/data/catalog";

export function SearchModal() {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClose = () => {
    setQuery("");
    closeSearch();
  };

  useEffect(() => {
    if (isSearchOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isSearchOpen) {
        setQuery("");
        closeSearch();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSearchOpen, closeSearch]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl overflow-hidden border border-[var(--color-border-strong)] bg-[var(--color-ink)] text-[var(--color-bone)] shadow-[var(--shadow-brutal)]"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 border-b border-[var(--color-border)] px-5 py-4">
              <Search className="h-4 w-4 text-[var(--color-accent)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="SEARCH ARCHIVE: HOODIES, DENIM, SNEAKERS, JACKETS..."
                className="flex-1 bg-transparent font-mono-tag text-xs text-[var(--color-bone)] placeholder:text-[var(--color-concrete)] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                className="border border-[var(--color-border)] p-1 text-[var(--color-concrete)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                aria-label="Close search"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Category Quick Pills */}
            <div className="flex flex-wrap items-center gap-2 border-b border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-3">
              <span className="font-mono-tag text-[10px] text-[var(--color-concrete)]">
                WALLS:
              </span>
              {CATEGORIES.map((c) => (
                <Link
                  key={c.slug}
                  href={`/shop?category=${c.slug}`}
                  onClick={handleClose}
                  className="border border-[var(--color-border-strong)] bg-[var(--color-ink)] px-3 py-1 font-mono-tag text-[10px] font-bold text-[var(--color-bone)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
                >
                  {c.name}
                </Link>
              ))}
            </div>

            {/* Results */}
            <div className="max-h-96 overflow-y-auto p-5">
              <p className="mb-3 font-mono-tag text-[10px] text-[var(--color-concrete)]">
                {query.trim()
                  ? `${results.length} RESULT${results.length === 1 ? "" : "S"}`
                  : "TRENDING IN WAREHOUSE"}
              </p>

              {results.length === 0 ? (
                <p className="py-8 text-center text-sm text-[var(--color-concrete)]">
                  No pieces matched &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {results.slice(0, 6).map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.slug}`}
                      onClick={handleClose}
                      className="flex items-center gap-3.5 border border-[var(--color-border)] bg-[var(--color-surface)] p-2 hover:border-[var(--color-accent)] transition-colors group"
                    >
                      <div className="relative h-16 w-14 shrink-0 overflow-hidden bg-[var(--color-ink)]">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="56px"
                          className="grade-shop-photo object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="truncate font-heading text-sm font-bold text-[var(--color-bone)] group-hover:text-[var(--color-accent)]">
                          {product.name}
                        </p>
                        <p className="font-mono-tag text-[10px] text-[var(--color-concrete)]">
                          {product.categoryLabel} · ${product.price.toFixed(2)}
                        </p>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 text-[var(--color-concrete)] group-hover:text-[var(--color-accent)] transition-colors" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
