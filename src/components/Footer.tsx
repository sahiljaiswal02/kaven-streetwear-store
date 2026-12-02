"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Truck, RotateCcw, ShieldCheck, CheckCircle2, MapPin } from "lucide-react";

const MARQUEE_TEXT =
  "KAVEN WAREHOUSE // CURATED VINTAGE. RAW STREET. // ARCHIVE DENIM // DEADSTOCK KNITS // LIMITED DROPS // FREE SHIPPING OVER $75 // ";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="mt-auto border-t border-[var(--color-border)] bg-[var(--color-ink)] text-[var(--color-bone)]">
      {/* Brutalist Marquee Strip */}
      <div className="overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-accent)] py-2 text-[var(--color-accent-ink)]">
        <div className="animate-marquee font-mono-tag text-[11px] font-bold tracking-[0.16em]">
          <span>{MARQUEE_TEXT}</span>
          <span>{MARQUEE_TEXT}</span>
        </div>
      </div>

      {/* Trust Strip */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-9 border-b border-[var(--color-border)]">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="flex items-start gap-3.5 sm:justify-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-accent)]">
              <Truck className="h-4 w-4" strokeWidth={1.75} />
            </div>
            <div>
              <h3 className="font-mono-tag text-xs font-bold text-[var(--color-bone)]">
                Free Shipping
              </h3>
              <p className="mt-1 text-xs text-[var(--color-concrete)]">
                On all warehouse orders over $75
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 sm:justify-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-accent)]">
              <RotateCcw className="h-4 w-4" strokeWidth={1.75} />
            </div>
            <div>
              <h3 className="font-mono-tag text-xs font-bold text-[var(--color-bone)]">
                30-Day Returns
              </h3>
              <p className="mt-1 text-xs text-[var(--color-concrete)]">
                Hassle-free exchanges & store credit
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 sm:justify-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-accent)]">
              <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />
            </div>
            <div>
              <h3 className="font-mono-tag text-xs font-bold text-[var(--color-bone)]">
                Verified Archive
              </h3>
              <p className="mt-1 text-xs text-[var(--color-concrete)]">
                100% encrypted checkout & legit-checked
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Band */}
      <div className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-mono-tag text-xs font-bold text-[var(--color-accent)]">
              DROP ALERTS // EARLY ACCESS
            </p>
            <p className="mt-1 text-sm text-[var(--color-bone-muted)]">
              First access to numbered vintage racks, restocks, and warehouse events.
            </p>
          </div>

          {subscribed ? (
            <div className="flex items-center gap-2 border border-[var(--color-accent)] bg-[var(--color-ink)] px-4 py-2.5 font-mono-tag text-[11px] text-[var(--color-accent)]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>IN THE LIST. USE KAVEN10 AT CHECKOUT FOR 10% OFF.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ENTER YOUR EMAIL"
                className="h-11 flex-1 border border-[var(--color-border-strong)] bg-[var(--color-ink)] px-3.5 font-mono-tag text-xs text-[var(--color-bone)] placeholder:text-[var(--color-concrete)] focus:border-[var(--color-accent)] focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="h-11 bg-[var(--color-accent)] px-6 font-mono-tag text-xs font-bold text-[var(--color-accent-ink)] transition-opacity hover:opacity-90"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Store Info & Links Grid */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <span className="font-display text-3xl tracking-wider text-[var(--color-bone)]">
              KAVEN
            </span>
            <p className="mt-2 font-mono-tag text-[10px] text-[var(--color-accent)]">
              CURATED VINTAGE. RAW STREET.
            </p>
            <div className="mt-4 flex items-start gap-2 text-xs text-[var(--color-concrete)]">
              <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[var(--color-bone-muted)]" />
              <span>
                420 Mercer St, Warehouse B<br />
                New York, NY 10013<br />
                Tue–Sun · 12PM – 8PM
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-mono-tag text-[11px] font-bold text-[var(--color-bone)]">
              Racks
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-[var(--color-concrete)]">
              <li>
                <Link href="/shop" className="hover:text-[var(--color-accent)] transition-colors">
                  All Archive Pieces
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=hoodies"
                  className="hover:text-[var(--color-accent)] transition-colors"
                >
                  Hoodies
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=outerwear"
                  className="hover:text-[var(--color-accent)] transition-colors"
                >
                  Jackets & Denim
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=t-shirts"
                  className="hover:text-[var(--color-accent)] transition-colors"
                >
                  Heavyweight Tees
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=accessories"
                  className="hover:text-[var(--color-accent)] transition-colors"
                >
                  Sneakers & Gear
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono-tag text-[11px] font-bold text-[var(--color-bone)]">
              Studio
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-[var(--color-concrete)]">
              <li>
                <Link href="/collection" className="hover:text-[var(--color-accent)] transition-colors">
                  Drops & Lookbook
                </Link>
              </li>
              <li>
                <Link href="/journal" className="hover:text-[var(--color-accent)] transition-colors">
                  Journal
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[var(--color-accent)] transition-colors">
                  About Warehouse
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono-tag text-[11px] font-bold text-[var(--color-bone)]">
              Client & Socials
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-[var(--color-concrete)]">
              <li>
                <Link href="/account" className="hover:text-[var(--color-accent)] transition-colors">
                  Order Tracking
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-[var(--color-accent)] transition-colors">
                  Checkout
                </Link>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--color-accent)] transition-colors"
                >
                  Instagram @kaven.archive
                </a>
              </li>
              <li>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--color-accent)] transition-colors"
                >
                  TikTok @kaven.studio
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--color-border)] pt-6 font-mono-tag text-[10px] text-[var(--color-concrete)] sm:flex-row">
          <p>© 2026 KAVEN WAREHOUSE. ALL RIGHTS RESERVED.</p>
          <p>PROMO CODE: KAVEN10 FOR 10% OFF FIRST ORDER</p>
        </div>
      </div>
    </footer>
  );
}
