"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { StoreShell } from "@/components/StoreShell";
import { SHOP_IMAGES } from "@/lib/shopImages";

const ARTICLES = [
  {
    tag: "CRAFT // TEXTILES",
    title: "Why 460gsm Fleece Defines Streetwear Drape",
    excerpt:
      "Inside our deadstock and studio knit program built for heavy structure and decades of wear.",
    date: "NOV 2026",
    image: "/images/downloads/cat_knitwear.jpg",
  },
  {
    tag: "ARCHIVE // DENIM",
    title: "Sourcing 14oz Rigid Selvedge From Forgotten Lots",
    excerpt:
      "How our buyers track down unwashed vintage denim stacks and repair-grade hardware.",
    date: "OCT 2026",
    image: SHOP_IMAGES.wallDenim.url,
  },
  {
    tag: "SPACE // WAREHOUSE",
    title: "Inside 420 Mercer Street: From Back Alley to Gallery",
    excerpt:
      "Brushed steel racks, concrete bays, and dusk lighting built around our physical drop table.",
    date: "SEP 2026",
    image: SHOP_IMAGES.entranceStore.url,
  },
];

export default function JournalPage() {
  return (
    <StoreShell>
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-10">
        <p className="font-mono-tag text-[10px] font-bold text-[var(--color-accent)]">
          KAVEN JOURNAL // ZINE
        </p>
        <h1 className="mt-2 font-display text-5xl sm:text-6xl text-[var(--color-bone)]">
          NOTES FROM THE WAREHOUSE
        </h1>
        <p className="mt-2 max-w-xl text-sm text-[var(--color-concrete)]">
          Field notes on vintage denim sourcing, textile weight, and street
          culture.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ARTICLES.map((post) => (
            <article
              key={post.title}
              className="group flex flex-col overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] transition-colors"
            >
              <div
                data-cursor="view"
                className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-ink)]"
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="grade-shop-photo object-cover group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between font-mono-tag text-[10px] text-[var(--color-concrete)]">
                    <span className="text-[var(--color-accent)]">{post.tag}</span>
                    <span>{post.date}</span>
                  </div>
                  <h2 className="mt-2.5 font-heading text-base font-bold text-[var(--color-bone)]">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--color-concrete)]">
                    {post.excerpt}
                  </p>
                </div>
                <Link
                  href="/shop"
                  className="mt-5 inline-flex items-center gap-1.5 font-mono-tag text-[10px] font-bold text-[var(--color-accent)] hover:underline"
                >
                  Explore Featured Racks
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </StoreShell>
  );
}
