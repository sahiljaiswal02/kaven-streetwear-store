"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShoppingBag, Flame, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";
import { FEATURED_DROP_PRODUCTS, PRODUCTS } from "@/data/catalog";
import { SHOP_IMAGES } from "@/lib/shopImages";
import { Footer } from "@/components/Footer";

interface MobileWalkthroughProps {
  reducedMotion: boolean;
}

export function MobileWalkthrough({ reducedMotion }: MobileWalkthroughProps) {
  const { cartCount, cartSubtotal, openCart, addToCart, isHydrated } =
    useStore();

  const walls = [
    {
      title: "DENIM",
      image: SHOP_IMAGES.wallDenim.mobileUrl,
      alt: SHOP_IMAGES.wallDenim.alt,
      href: "/shop?category=outerwear",
      cta: "Shop Denim",
    },
    {
      title: "SNEAKERS",
      image: SHOP_IMAGES.wallSneakers.mobileUrl,
      alt: SHOP_IMAGES.wallSneakers.alt,
      href: "/shop?category=accessories",
      cta: "Shop Sneakers",
    },
    {
      title: "JACKETS",
      image: SHOP_IMAGES.wallJackets.mobileUrl,
      alt: SHOP_IMAGES.wallJackets.alt,
      href: "/shop?category=outerwear",
      cta: "Shop Jackets",
    },
  ];

  const MotionDiv = reducedMotion ? "div" : motion.div;

  return (
    <div className="min-h-screen bg-[var(--color-ink)] text-[var(--color-bone)]">
      {/* Persistent Mini-Nav */}
      <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-ink)]/92 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
          <Link href="/" className="font-display text-2xl text-[var(--color-bone)]">
            KAVEN
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/shop"
              className="font-mono-tag text-[11px] font-bold text-[var(--color-bone-muted)]"
            >
              Shop
            </Link>
            <Link
              href="/collection"
              className="font-mono-tag text-[11px] font-bold text-[var(--color-bone-muted)]"
            >
              Drops
            </Link>
            <button
              type="button"
              onClick={openCart}
              className="inline-flex items-center gap-1.5 border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-2.5 py-1 font-mono-tag text-[10px] font-bold text-[var(--color-bone)]"
            >
              <ShoppingBag className="h-3 w-3" />
              <span>{isHydrated ? cartCount : 0}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Scene 1: Entrance */}
      <section className="relative flex min-h-[78vh] flex-col items-center justify-center overflow-hidden border-b border-[var(--color-border)] px-5 py-16 text-center">
        <Image
          src={SHOP_IMAGES.entranceStore.mobileUrl}
          alt={SHOP_IMAGES.entranceStore.alt}
          fill
          priority
          sizes="100vw"
          className="grade-shop-photo object-cover opacity-35"
        />
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 border border-[var(--color-accent)] bg-[var(--color-ink)]/85 px-3 py-1 font-mono-tag text-[10px] font-bold text-[var(--color-accent)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
            OPEN // WAREHOUSE 01
          </span>
          <h1 className="mt-4 font-display text-[clamp(4rem,22vw,8rem)] leading-[0.88] text-[var(--color-bone)]">
            KAVEN
          </h1>
          <p className="mt-3 font-mono-tag text-xs text-[var(--color-bone-muted)]">
            CURATED VINTAGE. RAW STREET.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/shop"
              className="bg-[var(--color-accent)] px-5 py-3 font-mono-tag text-xs font-bold text-[var(--color-accent-ink)]"
            >
              Shop Archive →
            </Link>
            <Link
              href="/collection"
              className="border border-[var(--color-border-strong)] bg-[var(--color-ink)]/80 px-5 py-3 font-mono-tag text-xs font-bold text-[var(--color-bone)]"
            >
              View Drops
            </Link>
          </div>
        </div>
      </section>

      {/* Scene 2: Rack Corridor (2.5D Stacked Cards) */}
      <section className="border-b border-[var(--color-border)] px-4 py-12">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <span className="font-mono-tag text-[10px] text-[var(--color-accent)]">
              AISLE 01 // RACK CORRIDOR
            </span>
            <h2 className="font-display text-4xl text-[var(--color-bone)]">
              HANGING ARCHIVE
            </h2>
          </div>
          <Link href="/shop" className="font-mono-tag text-[10px] text-[var(--color-concrete)]">
            ALL →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          {PRODUCTS.slice(0, 4).map((product, idx) => {
            const defaultSize = product.sizes.includes("M")
              ? "M"
              : product.sizes[0] || "OS";
            return (
              <MotionDiv
                key={product.id}
                {...(!reducedMotion && {
                  initial: { opacity: 0, y: 18 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: { duration: 0.45, delay: idx * 0.05 },
                })}
                className="border border-[var(--color-border)] bg-[var(--color-surface)] p-2.5"
              >
                <Link
                  href={`/product/${product.slug}`}
                  className="relative block aspect-[4/4.5] overflow-hidden bg-[var(--color-ink)]"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="50vw"
                    className="grade-shop-photo object-cover"
                  />
                  <span className="absolute right-1.5 top-1.5 bg-[var(--color-accent)] px-1.5 py-0.5 font-mono-tag text-[9px] font-bold text-[var(--color-accent-ink)]">
                    ${product.price.toFixed(0)}
                  </span>
                </Link>
                <Link
                  href={`/product/${product.slug}`}
                  className="mt-2 block truncate font-heading text-xs font-bold text-[var(--color-bone)]"
                >
                  {product.name}
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    addToCart(product, product.colors[0], defaultSize, 1)
                  }
                  className="mt-2 w-full border border-[var(--color-border-strong)] bg-[var(--color-ink)] py-1.5 font-mono-tag text-[9px] font-bold text-[var(--color-bone)]"
                >
                  Add ({defaultSize})
                </button>
              </MotionDiv>
            );
          })}
        </div>
      </section>

      {/* Scene 3: Category Walls */}
      <section className="border-b border-[var(--color-border)] px-4 py-12">
        <span className="font-mono-tag text-[10px] text-[var(--color-accent)]">
          SECTION 02 // WALLS
        </span>
        <h2 className="mb-5 font-display text-4xl text-[var(--color-bone)]">
          SHOP BY WALL
        </h2>
        <div className="space-y-4">
          {walls.map((w) => (
            <Link
              key={w.title}
              href={w.href}
              className="relative flex h-52 items-end overflow-hidden border border-[var(--color-border-strong)] p-5"
            >
              <Image
                src={w.image}
                alt={w.alt}
                fill
                sizes="100vw"
                className="grade-shop-photo object-cover opacity-55"
              />
              <div className="relative z-10 flex w-full items-end justify-between">
                <h3 className="font-display text-stroke-bone text-4xl leading-none">
                  {w.title}
                </h3>
                <span className="bg-[var(--color-accent)] px-3 py-1 font-mono-tag text-[10px] font-bold text-[var(--color-accent-ink)]">
                  {w.cta} →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Scene 4: Featured Drop */}
      <section className="border-b border-[var(--color-border)] px-4 py-12">
        <div className="inline-flex items-center gap-1.5 font-mono-tag text-[10px] font-bold text-[var(--color-accent)]">
          <Flame className="h-3.5 w-3.5" />
          <span>CENTER TABLE // DROP 04</span>
        </div>
        <h2 className="mt-1 mb-5 font-display text-4xl text-[var(--color-bone)]">
          SPOTLIGHT PIECES
        </h2>
        <div className="grid grid-cols-2 gap-3.5">
          {FEATURED_DROP_PRODUCTS.map((p) => (
            <Link
              key={p.id}
              href={`/product/${p.slug}`}
              className="border border-[var(--color-border)] bg-[var(--color-surface)] p-2.5"
            >
              <div className="relative aspect-square overflow-hidden bg-[var(--color-ink)]">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="50vw"
                  className="grade-shop-photo object-cover"
                />
                <span className="absolute left-1.5 top-1.5 bg-[var(--color-ink)]/90 px-1.5 py-0.5 font-mono-tag text-[9px] text-[var(--color-accent)]">
                  {p.stockCount ?? 4} LEFT
                </span>
              </div>
              <p className="mt-2 truncate font-heading text-xs font-bold text-[var(--color-bone)]">
                {p.name}
              </p>
              <p className="font-mono-tag text-[10px] text-[var(--color-accent)]">
                ${p.price.toFixed(0)}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Scene 5: Street Exit CTA */}
      <section className="relative overflow-hidden px-5 py-16 text-center">
        <Image
          src={SHOP_IMAGES.streetExit.mobileUrl}
          alt={SHOP_IMAGES.streetExit.alt}
          fill
          sizes="100vw"
          className="grade-shop-photo object-cover opacity-35"
        />
        <div className="relative z-10 mx-auto max-w-md border border-[var(--color-border-strong)] bg-[var(--color-ink)]/90 p-6">
          <span className="font-mono-tag text-[10px] text-[var(--color-accent)]">
            CHECKOUT COUNTER → MERCER ST.
          </span>
          <h2 className="mt-2 font-display text-4xl text-[var(--color-bone)]">
            LOCK IN YOUR BAG
          </h2>
          <div className="mt-5 flex flex-col gap-2.5">
            {isHydrated && cartCount > 0 ? (
              <Link
                href="/checkout"
                className="inline-flex h-11 items-center justify-center gap-2 bg-[var(--color-accent)] font-mono-tag text-xs font-bold text-[var(--color-accent-ink)]"
              >
                <Zap className="h-3.5 w-3.5" />
                Checkout (${cartSubtotal.toFixed(2)})
              </Link>
            ) : (
              <Link
                href="/shop"
                className="inline-flex h-11 items-center justify-center gap-2 bg-[var(--color-accent)] font-mono-tag text-xs font-bold text-[var(--color-accent-ink)]"
              >
                Browse Full Shop
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
