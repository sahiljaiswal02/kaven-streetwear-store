"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { SlidersHorizontal, ArrowUpDown } from "lucide-react";
import { motion } from "framer-motion";
import { StoreShell } from "@/components/StoreShell";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS } from "@/data/catalog";
import { CategorySlug } from "@/types/store";

const FILTER_TABS: { slug: CategorySlug; label: string }[] = [
  { slug: "all", label: "All Archive" },
  { slug: "hoodies", label: "Hoodies" },
  { slug: "knitwear", label: "Knitwear" },
  { slug: "t-shirts", label: "T-Shirts" },
  { slug: "outerwear", label: "Jackets & Denim" },
  { slug: "accessories", label: "Sneakers & Gear" },
];

type SortKey = "featured" | "price-asc" | "price-desc";

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const urlCategory = (searchParams.get("category") as CategorySlug) || "all";

  const activeCategory: CategorySlug = FILTER_TABS.some(
    (t) => t.slug === urlCategory
  )
    ? urlCategory
    : "all";
  const [sortBy, setSortBy] = useState<SortKey>("featured");

  const handleCategoryChange = (slug: CategorySlug) => {
    if (slug === "all") {
      router.replace("/shop", { scroll: false });
    } else {
      router.replace(`/shop?category=${slug}`, { scroll: false });
    }
  };

  const filteredProducts = useMemo(() => {
    const base =
      activeCategory === "all"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeCategory);

    if (sortBy === "price-asc") {
      return [...base].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...base].sort((a, b) => b.price - a.price);
    }
    return base;
  }, [activeCategory, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-10">
      {/* Header with subtle 2.5D hero depth */}
      <div className="relative overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-10">
        <span className="font-mono-tag text-[10px] text-[var(--color-accent)]">
          WAREHOUSE INVENTORY // LIVE RACKS
        </span>
        <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-display text-4xl sm:text-6xl leading-[0.9] text-[var(--color-bone)]">
              {FILTER_TABS.find((t) => t.slug === activeCategory)?.label ||
                "All Archive"}
            </h1>
            <p className="mt-2 max-w-lg text-sm text-[var(--color-concrete)]">
              Curated vintage, heavy cotton fleece, deadstock denim, and
              archive footwear.
            </p>
          </div>
          <p className="font-mono-tag text-xs text-[var(--color-bone-muted)]">
            [{filteredProducts.length} PIECE
            {filteredProducts.length === 1 ? "" : "S"}]
          </p>
        </div>
      </div>

      {/* Filter & Sort Controls */}
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <SlidersHorizontal className="mr-1 h-4 w-4 shrink-0 text-[var(--color-concrete)]" />
          {FILTER_TABS.map((tab) => {
            const active = activeCategory === tab.slug;
            return (
              <button
                key={tab.slug}
                type="button"
                onClick={() => handleCategoryChange(tab.slug)}
                className={`relative shrink-0 border px-4 py-1.5 font-mono-tag text-[10px] font-bold transition-colors ${
                  active
                    ? "border-[var(--color-accent)] text-[var(--color-accent-ink)]"
                    : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-bone-muted)] hover:border-[var(--color-bone)] hover:text-[var(--color-bone)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="shop-category-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 bg-[var(--color-accent)]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <ArrowUpDown className="h-3.5 w-3.5 text-[var(--color-concrete)]" />
          <label htmlFor="sort-select" className="sr-only">
            Sort products
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            className="h-9 border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 font-mono-tag text-[10px] font-bold text-[var(--color-bone)] focus:border-[var(--color-accent)] focus:outline-none"
          >
            <option value="featured">SORT: FEATURED</option>
            <option value="price-asc">PRICE: LOW TO HIGH</option>
            <option value="price-desc">PRICE: HIGH TO LOW</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        {filteredProducts.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <StoreShell>
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-center font-mono-tag text-xs text-[var(--color-concrete)]">
            LOADING RACKS...
          </div>
        }
      >
        <ShopContent />
      </Suspense>
    </StoreShell>
  );
}
