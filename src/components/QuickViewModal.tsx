"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Heart, Check, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";
import { Product } from "@/types/store";

function QuickViewContent({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState(
    product.sizes.includes("M") ? "M" : product.sizes[0] || "OS"
  );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 12 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 grid w-full max-w-3xl grid-cols-1 overflow-hidden border border-[var(--color-border-strong)] bg-[var(--color-ink)] text-[var(--color-bone)] shadow-[var(--shadow-brutal)] sm:grid-cols-2"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 z-20 flex h-8 w-8 items-center justify-center border border-[var(--color-border-strong)] bg-[var(--color-ink)] text-[var(--color-bone)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
        aria-label="Close quick view"
      >
        <X className="h-4 w-4" />
      </button>

      {/* Left Image */}
      <div className="relative aspect-[4/4.5] w-full bg-[var(--color-surface)]">
        <Image
          src={product.colors[colorIdx]?.image || product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, 380px"
          className="grade-shop-photo object-cover"
        />
      </div>

      {/* Right Info */}
      <div className="flex flex-col justify-between p-6 sm:p-8">
        <div>
          <p className="font-mono-tag text-[10px] text-[var(--color-accent)]">
            {product.categoryLabel}
          </p>
          <h2 className="mt-1.5 font-heading text-2xl font-bold text-[var(--color-bone)]">
            {product.name}
          </h2>
          <p className="mt-1 font-mono-tag text-lg font-bold text-[var(--color-bone)]">
            ${product.price.toFixed(2)}
          </p>

          <p className="mt-3 text-xs leading-relaxed text-[var(--color-concrete)]">
            {product.description}
          </p>

          {/* Color Selection */}
          <div className="mt-5">
            <div className="flex items-center justify-between font-mono-tag text-[10px]">
              <span className="text-[var(--color-bone)]">COLOR</span>
              <span className="text-[var(--color-concrete)]">
                {product.colors[colorIdx]?.name}
              </span>
            </div>
            <div className="mt-2 flex items-center gap-2.5">
              {product.colors.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setColorIdx(idx)}
                  aria-label={c.name}
                  className={`h-6 w-6 rounded-full border border-white/25 transition-all ${
                    idx === colorIdx
                      ? "ring-2 ring-[var(--color-accent)] ring-offset-2 ring-offset-[var(--color-ink)]"
                      : "opacity-80 hover:opacity-100"
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div className="mt-5">
            <div className="flex items-center justify-between font-mono-tag text-[10px]">
              <span className="text-[var(--color-bone)]">SIZE</span>
              <span className="text-[var(--color-concrete)]">{product.fitNotes}</span>
            </div>
            <div className="mt-2 grid grid-cols-5 gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`h-9 border font-mono-tag text-xs font-bold transition-all ${
                    size === s
                      ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
                      : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-bone)] hover:border-[var(--color-bone)]"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2.5">
          <div className="flex gap-2">
            <button
              type="button"
              data-cursor="add"
              onClick={() => {
                addToCart(
                  product,
                  product.colors[colorIdx] || product.colors[0],
                  size,
                  1
                );
                onClose();
              }}
              className="flex h-11 flex-1 items-center justify-center gap-2 bg-[var(--color-accent)] font-mono-tag text-xs font-bold text-[var(--color-accent-ink)] transition-opacity hover:opacity-90"
            >
              <Check className="h-3.5 w-3.5" />
              Add to Bag
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              className={`flex h-11 w-11 items-center justify-center border transition-colors ${
                isWishlisted(product.id)
                  ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
                  : "border-[var(--color-border-strong)] text-[var(--color-bone)] hover:border-[var(--color-accent)]"
              }`}
            >
              <Heart
                className="h-4 w-4"
                fill={isWishlisted(product.id) ? "currentColor" : "none"}
              />
            </button>
          </div>

          <Link
            href={`/product/${product.slug}`}
            onClick={onClose}
            className="inline-flex items-center justify-center gap-1.5 py-1.5 font-mono-tag text-[10px] text-[var(--color-concrete)] hover:text-[var(--color-accent)] transition-colors"
          >
            View full piece details
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export function QuickViewModal() {
  const { quickViewProduct, closeQuickView } = useStore();

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeQuickView}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
          />
          <QuickViewContent
            key={quickViewProduct.id}
            product={quickViewProduct}
            onClose={closeQuickView}
          />
        </div>
      )}
    </AnimatePresence>
  );
}
