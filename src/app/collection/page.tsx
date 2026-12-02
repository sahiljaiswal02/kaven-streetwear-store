"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Flame } from "lucide-react";
import { motion } from "framer-motion";
import { StoreShell } from "@/components/StoreShell";
import { ProductCard } from "@/components/ProductCard";
import { FEATURED_DROP_PRODUCTS } from "@/data/catalog";
import { SHOP_IMAGES } from "@/lib/shopImages";

const LOOKS = [
  {
    title: "LOOK 01 // WAREHOUSE LAYER",
    subtitle:
      "Heavyweight 460gsm fleece balanced against structured outerwear silhouettes.",
    image: "/images/hero-models.jpg",
    link: "/shop?category=hoodies",
    cta: "Shop Hoodies",
  },
  {
    title: "LOOK 02 // ARCHIVE DENIM",
    subtitle:
      "Deadstock 14oz rigid selvedge denim paired with studio court sneakers.",
    image: SHOP_IMAGES.wallDenim.url,
    link: "/shop?category=outerwear",
    cta: "Shop Denim & Jackets",
  },
  {
    title: "LOOK 03 // STUDIO UNIFORM",
    subtitle:
      "280gsm organic jersey tees paired with washed cotton twill accessories.",
    image: SHOP_IMAGES.rackRight.url,
    link: "/shop?category=t-shirts",
    cta: "Shop T-Shirts",
  },
];

export default function CollectionPage() {
  return (
    <StoreShell>
      <section className="relative overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <Image
          src={SHOP_IMAGES.entranceStore.url}
          alt={SHOP_IMAGES.entranceStore.alt}
          fill
          priority
          sizes="100vw"
          className="grade-shop-photo object-cover opacity-20"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
          <span className="inline-flex items-center gap-2 font-mono-tag text-[10px] font-bold text-[var(--color-accent)]">
            <Flame className="h-3.5 w-3.5" />
            SEASONAL DROPS // LOOKBOOK 04
          </span>
          <h1 className="mt-3 max-w-3xl font-display text-5xl sm:text-7xl leading-[0.88] text-[var(--color-bone)]">
            THE KAVEN ARCHIVE DROPS
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--color-bone-muted)]">
            A restrained study in proportion, weight, and street heritage.
            Numbered releases curated between deadstock lots and studio staples.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {LOOKS.map((look, idx) => (
            <motion.div
              key={look.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.48, delay: idx * 0.08 }}
              className="group flex flex-col overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] transition-colors"
            >
              <div
                data-cursor="view"
                className="relative aspect-[4/4.6] w-full overflow-hidden bg-[var(--color-ink)]"
              >
                <Image
                  src={look.image}
                  alt={look.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="grade-shop-photo object-cover object-top group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h2 className="font-heading text-lg font-bold text-[var(--color-bone)]">
                    {look.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--color-concrete)]">
                    {look.subtitle}
                  </p>
                </div>
                <Link
                  href={look.link}
                  className="mt-5 inline-flex items-center gap-2 font-mono-tag text-[11px] font-bold text-[var(--color-accent)] hover:underline"
                >
                  {look.cta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between border-t border-[var(--color-border)] pt-12">
          <h2 className="font-display text-3xl text-[var(--color-bone)]">
            LIMITED SPOTLIGHT PIECES
          </h2>
          <Link
            href="/shop"
            className="font-mono-tag text-xs font-bold text-[var(--color-accent)] hover:underline"
          >
            SHOP ALL →
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {FEATURED_DROP_PRODUCTS.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>
    </StoreShell>
  );
}
