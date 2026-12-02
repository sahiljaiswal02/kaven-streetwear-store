"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { StoreShell } from "@/components/StoreShell";
import { SHOP_IMAGES } from "@/lib/shopImages";

export default function AboutPage() {
  return (
    <StoreShell>
      <section className="bg-[var(--color-surface)] border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono-tag text-[10px] font-bold text-[var(--color-accent)]">
                ABOUT KAVEN WAREHOUSE
              </p>
              <h1 className="mt-3 font-display text-5xl sm:text-6xl leading-[0.9] text-[var(--color-bone)]">
                CURATED VINTAGE. RAW STREET.
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-bone-muted)]">
                Born in a Mercer Street back-alley warehouse, KAVEN pairs
                hand-sourced deadstock denim and vintage outerwear with
                small-batch heavyweight cotton essentials.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-concrete)]">
                Every garment on our racks is inspected, steamed, and archived
                by weight and proportion so timeless streetwear outlasts fast
                trends.
              </p>
              <Link
                href="/shop"
                className="mt-7 inline-flex h-11 items-center gap-2 bg-[var(--color-accent)] px-7 font-mono-tag text-xs font-bold text-[var(--color-accent-ink)] hover:opacity-90 transition-opacity"
              >
                Enter Catalog
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div
              data-cursor="view"
              className="relative aspect-[4/4.4] overflow-hidden border border-[var(--color-border-strong)] bg-[var(--color-ink)] lg:col-span-6"
            >
              <Image
                src={SHOP_IMAGES.entranceStore.url}
                alt={SHOP_IMAGES.entranceStore.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="grade-shop-photo object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
            <p className="font-mono-tag text-[11px] font-bold text-[var(--color-accent)]">
              01 // HEAVYWEIGHT JERSEY
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--color-bone-muted)]">
              460gsm organic cotton fleece and 280gsm dry-hand tees engineered
              for structured boxy drape.
            </p>
          </div>
          <div className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
            <p className="font-mono-tag text-[11px] font-bold text-[var(--color-accent)]">
              02 // VERIFIED DEADSTOCK
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--color-bone-muted)]">
              Numbered vintage selvedge denim, moto leathers, and archive
              sneakers authenticated in-house.
            </p>
          </div>
          <div className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
            <p className="font-mono-tag text-[11px] font-bold text-[var(--color-accent)]">
              03 // MERCER ST. SPACE
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--color-bone-muted)]">
              Walk our physical warehouse Tue–Sun or explore the racks from
              anywhere through our 3D digital corridor.
            </p>
          </div>
        </div>
      </section>
    </StoreShell>
  );
}
