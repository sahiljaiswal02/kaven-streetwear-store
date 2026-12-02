"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Eye } from "lucide-react";
import { motion } from "framer-motion";
import { Product } from "@/types/store";
import { useStore } from "@/context/StoreContext";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, openQuickView, isHydrated } =
    useStore();
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const activeColor = product.colors[selectedColorIdx] || product.colors[0];
  const displayImage = activeColor?.image || product.image;
  const wishlisted = isHydrated ? isWishlisted(product.id) : false;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.48,
        delay: Math.min(index * 0.05, 0.25),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group flex flex-col border border-[var(--color-border)] bg-[var(--color-surface)] p-2.5 transition-colors duration-300 hover:border-[var(--color-border-strong)]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Card Container */}
      <div
        className="relative aspect-[4/4.6] w-full overflow-hidden bg-[var(--color-ink-soft)]"
        data-cursor="view"
      >
        <Link
          href={`/product/${product.slug}`}
          className="block h-full w-full"
          aria-label={`View ${product.name}`}
        >
          <Image
            src={displayImage}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="grade-shop-photo object-cover object-center group-hover:scale-[1.04]"
          />
        </Link>

        {/* Tape / Stencil Badge */}
        {product.badge && (
          <span className="pointer-events-none absolute left-2.5 top-2.5 tape-strip px-2 py-0.5 font-mono-tag text-[9px] font-bold text-[var(--color-bone)]">
            {product.badge}
          </span>
        )}

        {/* Top-Right Wishlist & Quick View Buttons */}
        <div className="absolute right-2.5 top-2.5 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product.id);
            }}
            aria-label={
              wishlisted
                ? `Remove ${product.name} from wishlist`
                : `Save ${product.name} to wishlist`
            }
            className={`flex h-8 w-8 items-center justify-center border transition-all duration-200 ${
              wishlisted
                ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
                : "border-[var(--color-border-strong)] bg-[var(--color-ink)]/80 text-[var(--color-bone)] hover:border-[var(--color-accent)]"
            }`}
          >
            <Heart
              className="h-3.5 w-3.5"
              strokeWidth={1.8}
              fill={wishlisted ? "currentColor" : "none"}
            />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              openQuickView(product);
            }}
            aria-label={`Quick view ${product.name}`}
            className="flex h-8 w-8 items-center justify-center border border-[var(--color-border-strong)] bg-[var(--color-ink)]/80 text-[var(--color-bone)] opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            <Eye className="h-3.5 w-3.5" strokeWidth={1.8} />
          </button>
        </div>

        {/* Quick-Add Size Bar */}
        <div
          data-cursor="add"
          className={`absolute inset-x-2 bottom-2 border border-[var(--color-border-strong)] bg-[var(--color-ink)]/92 backdrop-blur-md p-2 transition-all duration-300 ${
            isHovered
              ? "opacity-100 translate-y-0"
              : "pointer-events-none opacity-0 translate-y-2"
          }`}
        >
          <p className="mb-1.5 text-center font-mono-tag text-[9px] font-bold text-[var(--color-concrete)]">
            ADD TO BAG
          </p>
          <div className="flex items-center justify-center gap-1">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => addToCart(product, activeColor, size, 1)}
                className="flex-1 border border-[var(--color-border)] py-1 font-mono-tag text-[10px] font-bold text-[var(--color-bone)] transition-colors hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-ink)]"
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Info + Mono Price Tag */}
      <div className="mt-3 flex flex-col px-0.5 pb-1">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/product/${product.slug}`}
            className="font-heading text-sm font-bold tracking-tight text-[var(--color-bone)] hover:text-[var(--color-accent)] transition-colors"
          >
            {product.name}
          </Link>

          <span className="shrink-0 bg-[var(--color-accent)] px-1.5 py-0.5 font-mono-tag text-[10px] font-bold text-[var(--color-accent-ink)]">
            ${product.price.toFixed(0)}
          </span>
        </div>

        <div className="mt-1 flex items-center justify-between">
          <span className="font-mono-tag text-[10px] text-[var(--color-concrete)]">
            {product.categoryLabel}
            {product.stockCount ? ` · ${product.stockCount} LEFT` : ""}
          </span>

          {product.compareAtPrice && (
            <span className="font-mono-tag text-[10px] text-[var(--color-concrete)] line-through">
              ${product.compareAtPrice.toFixed(0)}
            </span>
          )}
        </div>

        {/* Color Swatches */}
        <div
          className="mt-3 flex items-center gap-2"
          role="radiogroup"
          aria-label={`Color options for ${product.name}`}
        >
          {product.colors.map((color, idx) => {
            const isSelected = idx === selectedColorIdx;
            return (
              <button
                key={color.name}
                type="button"
                title={color.name}
                aria-label={color.name}
                aria-checked={isSelected}
                role="radio"
                onClick={() => setSelectedColorIdx(idx)}
                className={`h-3.5 w-3.5 rounded-full transition-all duration-150 border border-white/25 ${
                  isSelected
                    ? "ring-1 ring-[var(--color-accent)] ring-offset-2 ring-offset-[var(--color-surface)] scale-105"
                    : "opacity-80 hover:opacity-100"
                }`}
                style={{ backgroundColor: color.hex }}
              />
            );
          })}
        </div>
      </div>
    </motion.article>
  );
}
