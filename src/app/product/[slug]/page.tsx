"use client";

import React, { Suspense, useState, useMemo, use, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Heart,
  Check,
  Truck,
  RotateCcw,
  ChevronDown,
  ArrowLeft,
  Zap,
  Maximize2,
  X,
  Ruler,
  ShieldCheck,
  Share2,
  Minus,
  Plus,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { StoreShell } from "@/components/StoreShell";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

const APPAREL_SIZE_CHART = [
  { size: "XS", chest: '41"', length: '25.5"', shoulder: '19.5"' },
  { size: "S", chest: '43"', length: '26.5"', shoulder: '20.5"' },
  { size: "M", chest: '45"', length: '27.5"', shoulder: '21.5"' },
  { size: "L", chest: '48"', length: '28.5"', shoulder: '22.5"' },
  { size: "XL", chest: '51"', length: '29.5"', shoulder: '23.5"' },
];

function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted, isHydrated, showToast } =
    useStore();

  const product = useMemo(
    () => PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0],
    [slug]
  );

  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState(
    product.sizes.includes("M") ? "M" : product.sizes[0] || "OS"
  );
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string | null>("fabric");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const activeColor = product.colors[colorIdx] || product.colors[0];
  const activeImage = activeColor?.image || product.image;
  const wishlisted = isHydrated ? isWishlisted(product.id) : false;

  const stockCount = product.stockCount ?? 6;
  const stockPercent = Math.min(100, Math.max(14, (stockCount / 16) * 100));

  const related = useMemo(
    () =>
      PRODUCTS.filter((p) => p.id !== product.id)
        .sort((a, b) =>
          a.category === product.category
            ? -1
            : b.category === product.category
            ? 1
            : 0
        )
        .slice(0, 4),
    [product]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
        setSizeGuideOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleBuyNow = () => {
    addToCart(product, activeColor, size, quantity);
    router.push("/checkout");
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      showToast("Product link copied to clipboard");
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      showToast("Ready to share");
    }
  };

  return (
    <div className="relative overflow-hidden">
      {/* Subtle Cropped Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-0 select-none font-display text-[clamp(7rem,20vw,18rem)] leading-none text-stroke-bone opacity-[0.04]"
      >
        {product.categoryLabel}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-11 lg:px-10">
        {/* Top Metadata Bar + Breadcrumb */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] pb-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono-tag text-[10px] text-[var(--color-concrete)]"
          >
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-[var(--color-bone-muted)] hover:text-[var(--color-accent)] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Racks
            </Link>
            <span>/</span>
            <Link
              href={`/shop?category=${product.category}`}
              className="hover:text-[var(--color-accent)] transition-colors"
            >
              {product.categoryLabel}
            </Link>
            <span>/</span>
            <span className="text-[var(--color-bone)]">{product.name}</span>
          </nav>

          <div className="flex items-center gap-3 font-mono-tag text-[10px] text-[var(--color-concrete)]">
            <span className="hidden sm:inline">
              SKU: {product.id.toUpperCase()}
            </span>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1 text-[var(--color-bone-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
            >
              <Share2 className="h-3 w-3" />
              <span>{copiedLink ? "COPIED" : "SHARE"}</span>
            </button>
          </div>
        </div>

        {/* Main 2-Column Editorial Product Showcase */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* LEFT COLUMN: Gallery + Detail Strip */}
          <div className="lg:col-span-7 space-y-4">
            <div
              onClick={() => setLightboxOpen(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setLightboxOpen(true);
                }
              }}
              aria-label={`Inspect ${product.name} full size`}
              className="relative aspect-[4/4.4] w-full overflow-hidden border border-[var(--color-border-strong)] bg-[var(--color-surface)] cursor-pointer"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeImage}
                  initial={{ opacity: 0.55 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.55 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={activeImage}
                    alt={`${product.name} in ${activeColor.name}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="grade-shop-photo object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Corner Stencil / Tape Accents */}
              <div className="pointer-events-none absolute inset-x-4 top-4 flex items-start justify-between">
                {product.badge ? (
                  <span className="border border-[var(--color-border-strong)] bg-[var(--color-ink)]/80 px-3 py-1 font-mono-tag text-[10px] font-bold text-[var(--color-bone)]">
                    {product.badge}
                  </span>
                ) : (
                  <span className="border border-[var(--color-border-strong)] bg-[var(--color-ink)]/80 px-3 py-1 font-mono-tag text-[10px] text-[var(--color-bone-muted)]">
                    ARCHIVE PIECE
                  </span>
                )}

                <span className="flex h-8 w-8 items-center justify-center border border-[var(--color-border-strong)] bg-[var(--color-ink)]/80 text-[var(--color-bone)]">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </div>

              {/* Bottom Spec Strip inside Image */}
              <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between border border-[var(--color-border)] bg-[var(--color-ink)]/82 px-3 py-2 backdrop-blur-sm">
                <span className="font-mono-tag text-[9px] text-[var(--color-bone-muted)]">
                  COLORWAY // {activeColor.name}
                </span>
                <span className="font-mono-tag text-[9px] text-[var(--color-accent)]">
                  CLICK TO INSPECT [+]
                </span>
              </div>
            </div>

            {/* Thumbnail Strip + Texture Spec Card */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {product.colors.map((c, idx) => {
                const selected = idx === colorIdx;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColorIdx(idx)}
                    className={`relative aspect-[4/4] overflow-hidden border bg-[var(--color-surface)] text-left transition-colors ${
                      selected
                        ? "border-[var(--color-accent)]"
                        : "border-[var(--color-border)] hover:border-[var(--color-border-strong)]"
                    }`}
                  >
                    <Image
                      src={c.image || product.image}
                      alt={`${product.name} ${c.name}`}
                      fill
                      sizes="180px"
                      className="grade-shop-photo object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-2">
                      <span
                        className={`block truncate font-mono-tag text-[9px] font-bold ${
                          selected
                            ? "text-[var(--color-accent)]"
                            : "text-[var(--color-bone)]"
                        }`}
                      >
                        {c.name}
                      </span>
                    </div>
                  </button>
                );
              })}

              {/* Authenticity Spec Tile */}
              <div className="flex flex-col justify-between border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
                <ShieldCheck className="h-4 w-4 text-[var(--color-accent)]" />
                <div>
                  <p className="font-mono-tag text-[9px] font-bold text-[var(--color-bone)]">
                    LEGIT CHECKED
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-[var(--color-concrete)]">
                    Steamed & inspected at Mercer St.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Sticky Purchase Console */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8 shadow-[var(--shadow-brutal)]">
            {/* Category + Stock Bar */}
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-tag text-[10px] font-bold text-[var(--color-accent)]">
                {product.categoryLabel} {"//"} WAREHOUSE LOT
              </span>
              <span className="font-mono-tag text-[10px] text-[var(--color-bone-muted)]">
                {stockCount} LEFT
              </span>
            </div>
            <div className="mt-2 h-[2px] w-full bg-[var(--color-ink)]">
              <div
                className="h-full bg-[var(--color-accent)]"
                style={{ width: `${stockPercent}%` }}
              />
            </div>

            <h1 className="mt-4 font-display text-4xl sm:text-5xl leading-[0.9] text-[var(--color-bone)]">
              {product.name}
            </h1>

            {/* Price Tag */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="bg-[var(--color-accent)] px-3 py-1 font-mono-tag text-lg font-bold text-[var(--color-accent-ink)]">
                ${product.price.toFixed(2)}
              </span>
              {product.compareAtPrice && (
                <>
                  <span className="font-mono-tag text-sm text-[var(--color-concrete)] line-through">
                    ${product.compareAtPrice.toFixed(2)}
                  </span>
                  <span className="border border-[var(--color-accent)] px-2 py-0.5 font-mono-tag text-[10px] text-[var(--color-accent)]">
                    SAVE ${(product.compareAtPrice - product.price).toFixed(0)}
                  </span>
                </>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--color-bone-muted)]">
              {product.description}
            </p>

            {/* Color Selector */}
            <div className="mt-6 border-t border-[var(--color-border)] pt-5">
              <div className="flex items-center justify-between font-mono-tag text-[10px]">
                <span className="text-[var(--color-bone)]">COLORWAY</span>
                <span className="text-[var(--color-accent)]">
                  {activeColor.name}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {product.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColorIdx(idx)}
                    aria-label={c.name}
                    className={`flex items-center gap-2 border px-2.5 py-1.5 transition-all ${
                      idx === colorIdx
                        ? "border-[var(--color-accent)] bg-[var(--color-ink)] text-[var(--color-bone)]"
                        : "border-[var(--color-border)] bg-[var(--color-ink)]/50 text-[var(--color-concrete)] hover:border-[var(--color-border-strong)]"
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-white/25"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span className="font-mono-tag text-[9px] font-bold">
                      {c.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector + Size Guide */}
            <div className="mt-6">
              <div className="flex items-center justify-between font-mono-tag text-[10px]">
                <span className="text-[var(--color-bone)]">SELECT SIZE</span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1 text-[var(--color-concrete)] hover:text-[var(--color-accent)] transition-colors"
                >
                  <Ruler className="h-3 w-3" />
                  <span>SIZE GUIDE</span>
                </button>
              </div>
              <div className="mt-2.5 grid grid-cols-5 gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`h-11 border font-mono-tag text-xs font-bold transition-all ${
                      size === s
                        ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
                        : "border-[var(--color-border-strong)] bg-[var(--color-ink)] text-[var(--color-bone)] hover:border-[var(--color-bone)]"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <p className="mt-2 font-mono-tag text-[10px] text-[var(--color-concrete)]">
                FIT // {product.fitNotes}
              </p>
            </div>

            {/* Quantity + Primary CTAs */}
            <div className="mt-6 flex flex-col gap-2.5">
              <div className="flex gap-2">
                {/* Quantity Stepper */}
                <div className="flex h-12 items-center border border-[var(--color-border-strong)] bg-[var(--color-ink)]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-full w-9 items-center justify-center text-[var(--color-bone)] hover:text-[var(--color-accent)] transition-colors"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-7 text-center font-mono-tag text-xs font-bold text-[var(--color-bone)]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) => Math.min(stockCount, q + 1))
                    }
                    aria-label="Increase quantity"
                    className="flex h-full w-9 items-center justify-center text-[var(--color-bone)] hover:text-[var(--color-accent)] transition-colors"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  data-cursor="add"
                  onClick={() =>
                    addToCart(product, activeColor, size, quantity)
                  }
                  className="flex h-12 flex-1 items-center justify-center gap-2 bg-[var(--color-accent)] font-mono-tag text-xs font-bold text-[var(--color-accent-ink)] transition-opacity hover:opacity-90"
                >
                  <Check className="h-4 w-4" />
                  Add to Bag · ${(product.price * quantity).toFixed(2)}
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Save to wishlist"
                  className={`flex h-12 w-12 items-center justify-center border transition-colors ${
                    wishlisted
                      ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
                      : "border-[var(--color-border-strong)] bg-[var(--color-ink)] text-[var(--color-bone)] hover:border-[var(--color-accent)]"
                  }`}
                >
                  <Heart
                    className="h-4 w-4"
                    fill={wishlisted ? "currentColor" : "none"}
                  />
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                className="flex h-11 w-full items-center justify-center gap-2 border border-[var(--color-border-strong)] bg-[var(--color-ink)] font-mono-tag text-xs font-bold text-[var(--color-bone)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                <Zap className="h-3.5 w-3.5" />
                Instant Checkout
              </button>
            </div>

            {/* Technical Spec Grid */}
            <div className="mt-6 grid grid-cols-2 gap-px bg-[var(--color-border)] border border-[var(--color-border)]">
              <div className="bg-[var(--color-ink)] p-3">
                <p className="font-mono-tag text-[9px] text-[var(--color-concrete)]">
                  SHIPPING
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-[var(--color-bone)]">
                  <Truck className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                  Free over $75
                </p>
              </div>
              <div className="bg-[var(--color-ink)] p-3">
                <p className="font-mono-tag text-[9px] text-[var(--color-concrete)]">
                  RETURNS
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-[var(--color-bone)]">
                  <RotateCcw className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                  30-day window
                </p>
              </div>
            </div>

            {/* Accordions */}
            <div className="mt-6 divide-y divide-[var(--color-border)] border-t border-b border-[var(--color-border)]">
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(
                      openAccordion === "fabric" ? null : "fabric"
                    )
                  }
                  className="flex w-full items-center justify-between py-3.5 text-left font-mono-tag text-[10px] font-bold text-[var(--color-bone)]"
                >
                  <span>FABRIC & CARE SPEC</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      openAccordion === "fabric" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {openAccordion === "fabric" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-4 text-xs leading-relaxed text-[var(--color-concrete)]">
                        {product.fabricDetails}. Cold gentle cycle inside-out.
                        Lay flat or hang dry on wide wooden hangers.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(
                      openAccordion === "shipping" ? null : "shipping"
                    )
                  }
                  className="flex w-full items-center justify-between py-3.5 text-left font-mono-tag text-[10px] font-bold text-[var(--color-bone)]"
                >
                  <span>WAREHOUSE DISPATCH & RETURNS</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      openAccordion === "shipping" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {openAccordion === "shipping" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-4 text-xs leading-relaxed text-[var(--color-concrete)]">
                        Dispatched from 420 Mercer St. within 24 business hours.
                        Standard delivery 3–5 business days; Express 2-Day Air
                        available at checkout.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-20 border-t border-[var(--color-border)] pt-14">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-tag text-[10px] font-bold text-[var(--color-accent)]">
                COMPLETE THE FIT // ARCHIVE MATCH
              </span>
              <h2 className="mt-1 font-display text-4xl text-[var(--color-bone)]">
                PAIR IT WITH
              </h2>
            </div>
            <Link
              href="/shop"
              className="font-mono-tag text-[11px] font-bold text-[var(--color-bone-muted)] hover:text-[var(--color-accent)] transition-colors"
            >
              ALL RACKS →
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {related.map((p, idx) => (
              <ProductCard key={p.id} product={p} index={idx} />
            ))}
          </div>
        </section>
      </div>

      {/* Mobile Sticky Quick Purchase Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-[var(--color-border-strong)] bg-[var(--color-ink)]/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="min-w-0">
          <p className="truncate font-heading text-xs font-bold text-[var(--color-bone)]">
            {product.name}
          </p>
          <p className="font-mono-tag text-[10px] text-[var(--color-accent)]">
            ${product.price.toFixed(2)} · SZ {size}
          </p>
        </div>
        <button
          type="button"
          onClick={() => addToCart(product, activeColor, size, quantity)}
          className="shrink-0 bg-[var(--color-accent)] px-4 py-2.5 font-mono-tag text-[10px] font-bold text-[var(--color-accent-ink)]"
        >
          ADD TO BAG
        </button>
      </div>

      {/* Fullscreen Zoom Inspection Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxOpen(false)}
              className="fixed inset-0 bg-black/90 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 h-[82vh] w-full max-w-3xl border border-[var(--color-border-strong)] bg-[var(--color-ink)]"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close inspection lightbox"
                className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center border border-[var(--color-border-strong)] bg-[var(--color-ink)] text-[var(--color-bone)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                <X className="h-4 w-4" />
              </button>
              <Image
                src={activeImage}
                alt={`${product.name} detailed inspection`}
                fill
                sizes="90vw"
                className="grade-shop-photo object-contain p-4"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between border border-[var(--color-border)] bg-[var(--color-ink)]/90 px-4 py-2 font-mono-tag text-[10px] text-[var(--color-bone)]">
                <span>
                  {product.name} · {activeColor.name}
                </span>
                <span className="text-[var(--color-concrete)]">[ESC] CLOSE</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Size & Fit Measurement Modal */}
      <AnimatePresence>
        {sizeGuideOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSizeGuideOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="relative z-10 w-full max-w-md border border-[var(--color-border-strong)] bg-[var(--color-ink)] p-6 shadow-[var(--shadow-brutal)]"
            >
              <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-3">
                <span className="font-mono-tag text-xs font-bold text-[var(--color-accent)]">
                  SIZE & FIT MEASUREMENTS
                </span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(false)}
                  aria-label="Close size guide"
                  className="text-[var(--color-concrete)] hover:text-[var(--color-bone)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-xs text-[var(--color-concrete)]">
                Measured flat across garment. {product.fitNotes}.
              </p>
              <table className="mt-4 w-full border-collapse font-mono-tag text-[11px]">
                <thead>
                  <tr className="border-b border-[var(--color-border)] text-[var(--color-concrete)]">
                    <th className="py-2 text-left">SIZE</th>
                    <th className="py-2 text-left">CHEST</th>
                    <th className="py-2 text-left">LENGTH</th>
                    <th className="py-2 text-left">SHOULDER</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border)]">
                  {APPAREL_SIZE_CHART.map((row) => (
                    <tr key={row.size} className="text-[var(--color-bone)]">
                      <td className="py-2 font-bold text-[var(--color-accent)]">
                        {row.size}
                      </td>
                      <td className="py-2">{row.chest}</td>
                      <td className="py-2">{row.length}</td>
                      <td className="py-2">{row.shoulder}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <StoreShell>
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-20 text-center font-mono-tag text-xs text-[var(--color-concrete)]">
            LOADING PIECE...
          </div>
        }
      >
        <ProductDetailContent params={params} />
      </Suspense>
    </StoreShell>
  );
}
