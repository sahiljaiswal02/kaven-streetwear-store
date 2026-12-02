"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, ShoppingBag, Flame, Zap } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { FEATURED_DROP_PRODUCTS, PRODUCTS } from "@/data/catalog";
import { SHOP_IMAGES } from "@/lib/shopImages";

const SCENES = [
  { id: "entrance", label: "01 ENTRANCE", at: 0.04 },
  { id: "corridor", label: "02 RACKS", at: 0.28 },
  { id: "walls", label: "03 WALLS", at: 0.54 },
  { id: "drop", label: "04 DROP", at: 0.76 },
  { id: "exit", label: "05 EXIT", at: 0.94 },
];

const CORRIDOR_ITEMS = [
  { product: PRODUCTS[0], side: "left" as const },
  { product: PRODUCTS[1], side: "right" as const },
  { product: PRODUCTS[2], side: "left" as const },
  { product: PRODUCTS[4], side: "right" as const },
];

const WALL_CATEGORIES = [
  {
    title: "DENIM",
    subtitle: "14oz Selvedge & Washed Deadstock",
    image: SHOP_IMAGES.wallDenim.url,
    alt: SHOP_IMAGES.wallDenim.alt,
    href: "/shop?category=outerwear",
    cta: "Shop Denim",
  },
  {
    title: "SNEAKERS",
    subtitle: "Archive High-Tops & Court Runners",
    image: SHOP_IMAGES.wallSneakers.url,
    alt: SHOP_IMAGES.wallSneakers.alt,
    href: "/shop?category=accessories",
    cta: "Shop Sneakers",
  },
  {
    title: "JACKETS",
    subtitle: "Leather Moto, Bombers & Overshirts",
    image: SHOP_IMAGES.wallJackets.url,
    alt: SHOP_IMAGES.wallJackets.alt,
    href: "/shop?category=outerwear",
    cta: "Shop Jackets",
  },
];

function useDropCountdown() {
  const [secondsLeft, setSecondsLeft] = useState(14 * 3600 + 28 * 60 + 42);
  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  return `${hrs}:${mins}:${secs}`;
}

function sceneOpacity(progress: number, start: number, end: number) {
  const fade = 0.055;
  if (progress < start - fade || progress > end + fade) return 0;
  if (progress < start) return Math.max(0, (progress - (start - fade)) / fade);
  if (progress > end) return Math.max(0, 1 - (progress - end) / fade);
  return 1;
}

interface WalkthroughHudProps {
  progress: number;
  onJumpTo: (ratio: number) => void;
}

export function WalkthroughHud({ progress, onJumpTo }: WalkthroughHudProps) {
  const { cartCount, cartSubtotal, openCart, addToCart, isHydrated } =
    useStore();
  const countdown = useDropCountdown();
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>(
    {}
  );

  const activeSceneIdx = (() => {
    if (progress < 0.18) return 0;
    if (progress < 0.44) return 1;
    if (progress < 0.68) return 2;
    if (progress < 0.87) return 3;
    return 4;
  })();

  const op1 = sceneOpacity(progress, 0.0, 0.14);
  const op2 = sceneOpacity(progress, 0.2, 0.41);
  const op3 = sceneOpacity(progress, 0.46, 0.65);
  const op4 = sceneOpacity(progress, 0.7, 0.84);
  const op5 = sceneOpacity(progress, 0.88, 1.0);

  const getSize = (productId: string, sizes: string[]) =>
    selectedSizes[productId] || (sizes.includes("M") ? "M" : sizes[0] || "OS");

  return (
    <>
      {/* Persistent Minimal HUD Navbar */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-ink)]/78 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-8">
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
          >
            <span className="font-display text-2xl tracking-wider text-[var(--color-bone)] group-hover:text-[var(--color-accent)] transition-colors">
              KAVEN
            </span>
            <span className="hidden md:inline-block font-mono-tag text-[9px] text-[var(--color-concrete)] border border-[var(--color-border)] px-1.5 py-0.5">
              3D WAREHOUSE
            </span>
          </Link>

          <nav
            aria-label="Walkthrough quick links"
            className="flex items-center gap-5 sm:gap-7"
          >
            <Link
              href="/shop"
              className="font-mono-tag text-[11px] font-bold text-[var(--color-bone-muted)] hover:text-[var(--color-accent)] transition-colors"
            >
              Shop
            </Link>
            <Link
              href="/collection"
              className="font-mono-tag text-[11px] font-bold text-[var(--color-bone-muted)] hover:text-[var(--color-accent)] transition-colors"
            >
              Drops
            </Link>
            <button
              type="button"
              onClick={openCart}
              data-cursor="add"
              className="inline-flex items-center gap-2 border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 py-1.5 font-mono-tag text-[10px] font-bold text-[var(--color-bone)] hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-ink)] transition-colors"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>BAG ({isHydrated ? cartCount : 0})</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Scene Progress Indicator Rail (Right Side) */}
      <aside
        aria-label="Walkthrough progress"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 lg:flex"
      >
        {SCENES.map((scene, idx) => {
          const isActive = idx === activeSceneIdx;
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => onJumpTo(scene.at)}
              className="group flex items-center gap-2.5 text-right"
            >
              <span
                className={`font-mono-tag text-[9px] transition-all duration-200 ${
                  isActive
                    ? "text-[var(--color-accent)] opacity-100"
                    : "text-[var(--color-concrete)] opacity-0 group-hover:opacity-100"
                }`}
              >
                {scene.label}
              </span>
              <span
                className={`block h-[2px] transition-all duration-300 ${
                  isActive
                    ? "w-7 bg-[var(--color-accent)]"
                    : "w-3 bg-[var(--color-border-strong)] group-hover:w-5 group-hover:bg-[var(--color-bone)]"
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* Fixed Viewport Stage for Scenes 1-5 */}
      <div className="pointer-events-none fixed inset-0 z-20 flex items-center justify-center pt-14">
        {/* SCENE 1: ENTRANCE */}
        <section
          aria-label="Warehouse Entrance"
          style={{
            opacity: op1,
            pointerEvents: op1 > 0.3 ? "auto" : "none",
            transform: `translateY(${(1 - op1) * 18}px)`,
          }}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center transition-transform duration-150"
        >
          <div className="mb-4 inline-flex items-center gap-2 border border-[var(--color-accent)] bg-[var(--color-ink)]/85 px-3.5 py-1">
            <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" />
            <span className="animate-neon-flicker font-mono-tag text-xs font-bold text-[var(--color-accent)]">
              OPEN // WAREHOUSE 01
            </span>
          </div>

          <h1 className="font-display text-[clamp(4.2rem,14vw,13rem)] leading-[0.86] tracking-tight text-[var(--color-bone)] drop-shadow-[0_14px_40px_rgba(0,0,0,0.9)]">
            KAVEN
          </h1>

          <p className="mt-4 font-mono-tag text-xs sm:text-sm font-bold tracking-[0.22em] text-[var(--color-bone-muted)]">
            CURATED VINTAGE. RAW STREET.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onJumpTo(0.28)}
              className="inline-flex items-center gap-2 bg-[var(--color-accent)] px-5 py-2.5 font-mono-tag text-[11px] font-bold text-[var(--color-accent-ink)] hover:opacity-90 transition-opacity"
            >
              Walk The Racks
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 border border-[var(--color-border-strong)] bg-[var(--color-ink)]/80 px-5 py-2.5 font-mono-tag text-[11px] font-bold text-[var(--color-bone)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
            >
              Skip To Catalog
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-12 flex flex-col items-center gap-2 font-mono-tag text-[10px] text-[var(--color-concrete)]">
            <span>SCROLL TO ENTER</span>
            <span className="block h-8 w-[1px] bg-gradient-to-b from-[var(--color-accent)] to-transparent" />
          </div>
        </section>

        {/* SCENE 2: RACK CORRIDOR */}
        <section
          aria-label="Rack Corridor Products"
          style={{
            opacity: op2,
            pointerEvents: op2 > 0.3 ? "auto" : "none",
          }}
          className="absolute inset-x-0 top-14 bottom-0 mx-auto flex max-w-6xl flex-col justify-center px-6"
        >
          <div className="mb-5 flex items-end justify-between">
            <div>
              <span className="font-mono-tag text-[10px] text-[var(--color-accent)]">
                AISLE 01 // RACK CORRIDOR
              </span>
              <h2 className="font-display text-4xl sm:text-5xl text-[var(--color-bone)]">
                HANGING ARCHIVE
              </h2>
            </div>
            <Link
              href="/shop"
              className="font-mono-tag text-[11px] text-[var(--color-bone-muted)] hover:text-[var(--color-accent)] transition-colors"
            >
              ALL RACKS →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {CORRIDOR_ITEMS.map(({ product, side }, idx) => {
              const activeSize = getSize(product.id, product.sizes);
              const shift = (progress - 0.3) * (side === "left" ? -18 : 18);
              return (
                <div
                  key={product.id}
                  style={{
                    transform: `translate3d(0, ${
                      idx % 2 === 0 ? shift : -shift
                    }px, 0)`,
                  }}
                  className="group relative flex flex-col border border-[var(--color-border-strong)] bg-[var(--color-ink)]/90 backdrop-blur-md p-3 transition-all duration-300 hover:-translate-y-2 hover:border-[var(--color-accent)] hover:shadow-[var(--shadow-brutal)]"
                >
                  {/* Hanger Hook Detail */}
                  <div className="mx-auto mb-2 h-2 w-8 border-t border-x border-[var(--color-concrete)]/50" />

                  <Link
                    href={`/product/${product.slug}`}
                    data-cursor="view"
                    className="relative aspect-[4/4.2] w-full overflow-hidden bg-[var(--color-surface)]"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 1024px) 45vw, 240px"
                      className="grade-shop-photo object-cover group-hover:scale-105"
                    />
                    <span className="absolute right-2 top-2 bg-[var(--color-accent)] px-1.5 py-0.5 font-mono-tag text-[10px] font-bold text-[var(--color-accent-ink)]">
                      ${product.price.toFixed(0)}
                    </span>
                  </Link>

                  <div className="mt-3">
                    <Link
                      href={`/product/${product.slug}`}
                      className="block truncate font-heading text-sm font-bold text-[var(--color-bone)] group-hover:text-[var(--color-accent)]"
                    >
                      {product.name}
                    </Link>

                    <div className="mt-2 flex items-center gap-1">
                      {product.sizes.slice(0, 4).map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() =>
                            setSelectedSizes((prev) => ({
                              ...prev,
                              [product.id]: s,
                            }))
                          }
                          className={`flex-1 border py-0.5 font-mono-tag text-[9px] font-bold transition-colors ${
                            activeSize === s
                              ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
                              : "border-[var(--color-border)] text-[var(--color-concrete)] hover:text-[var(--color-bone)]"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      data-cursor="add"
                      onClick={() =>
                        addToCart(product, product.colors[0], activeSize, 1)
                      }
                      className="mt-2.5 w-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] py-1.5 font-mono-tag text-[10px] font-bold text-[var(--color-bone)] hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-ink)] transition-colors"
                    >
                      Add to Bag
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SCENE 3: CATEGORY WALLS */}
        <section
          aria-label="Category Walls"
          style={{
            opacity: op3,
            pointerEvents: op3 > 0.3 ? "auto" : "none",
          }}
          className="absolute inset-x-0 top-14 bottom-0 mx-auto flex max-w-6xl flex-col justify-center px-6"
        >
          <div className="mb-5">
            <span className="font-mono-tag text-[10px] text-[var(--color-accent)]">
              SECTION 02 // WAREHOUSE WALLS
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-[var(--color-bone)]">
              SHOP BY WALL
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {WALL_CATEGORIES.map((wall) => (
              <Link
                key={wall.title}
                href={wall.href}
                data-cursor="view"
                className="group relative flex h-[340px] flex-col justify-between overflow-hidden border border-[var(--color-border-strong)] bg-[var(--color-ink)] p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--color-accent)]"
              >
                <Image
                  src={wall.image}
                  alt={wall.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 340px"
                  className="grade-shop-photo object-cover opacity-55 group-hover:scale-105 group-hover:opacity-75"
                />
                <div className="relative z-10 flex items-center justify-between">
                  <span className="tape-strip px-2 py-0.5 font-mono-tag text-[9px] text-[var(--color-bone)]">
                    WALL DISPLAY
                  </span>
                  <ArrowRight className="h-4 w-4 text-[var(--color-accent)] transition-transform group-hover:translate-x-1" />
                </div>

                <div className="relative z-10">
                  <h3 className="font-display text-stroke-bone text-5xl sm:text-6xl leading-none transition-colors group-hover:text-[var(--color-accent)] group-hover:[-webkit-text-stroke:0px]">
                    {wall.title}
                  </h3>
                  <p className="mt-2 text-xs text-[var(--color-bone-muted)]">
                    {wall.subtitle}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 bg-[var(--color-accent)] px-3 py-1 font-mono-tag text-[10px] font-bold text-[var(--color-accent-ink)]">
                    {wall.cta} →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* SCENE 4: FEATURED DROP CENTER TABLE */}
        <section
          aria-label="Featured Drop Table"
          style={{
            opacity: op4,
            pointerEvents: op4 > 0.3 ? "auto" : "none",
          }}
          className="absolute inset-x-0 top-14 bottom-0 mx-auto flex max-w-6xl flex-col justify-center px-6"
        >
          <div className="border border-[var(--color-accent)]/60 bg-[var(--color-ink)]/90 backdrop-blur-md p-6 sm:p-8 shadow-[var(--shadow-brutal)]">
            <div className="flex flex-col justify-between gap-4 border-b border-[var(--color-border)] pb-5 sm:flex-row sm:items-end">
              <div>
                <div className="inline-flex items-center gap-2 font-mono-tag text-[10px] font-bold text-[var(--color-accent)]">
                  <Flame className="h-3.5 w-3.5" />
                  <span>CENTER TABLE // LIMITED DROP 04</span>
                </div>
                <h2 className="mt-1 font-display text-4xl sm:text-5xl text-[var(--color-bone)]">
                  SPOTLIGHT PIECES
                </h2>
              </div>

              <div className="flex items-center gap-3 border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 py-2">
                <span className="font-mono-tag text-[10px] text-[var(--color-concrete)]">
                  DROP CLOSES IN
                </span>
                <span className="font-mono-tag text-base font-bold text-[var(--color-accent)] tabular-nums">
                  {countdown}
                </span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {FEATURED_DROP_PRODUCTS.map((product) => {
                const defaultSize = product.sizes.includes("M")
                  ? "M"
                  : product.sizes[0] || "OS";
                return (
                  <div
                    key={product.id}
                    className="group flex flex-col border border-[var(--color-border)] bg-[var(--color-surface)] p-2.5 hover:border-[var(--color-accent)] transition-colors"
                  >
                    <Link
                      href={`/product/${product.slug}`}
                      data-cursor="view"
                      className="relative aspect-square w-full overflow-hidden bg-[var(--color-ink)]"
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 1024px) 45vw, 220px"
                        className="grade-shop-photo object-cover group-hover:scale-105"
                      />
                      <span className="absolute left-2 top-2 bg-[var(--color-ink)]/90 px-1.5 py-0.5 font-mono-tag text-[9px] font-bold text-[var(--color-accent)]">
                        {product.stockCount ?? 4} LEFT
                      </span>
                    </Link>

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <Link
                        href={`/product/${product.slug}`}
                        className="truncate font-heading text-xs font-bold text-[var(--color-bone)] hover:text-[var(--color-accent)]"
                      >
                        {product.name}
                      </Link>
                      <span className="font-mono-tag text-xs font-bold text-[var(--color-accent)]">
                        ${product.price.toFixed(0)}
                      </span>
                    </div>

                    <button
                      type="button"
                      data-cursor="add"
                      onClick={() =>
                        addToCart(product, product.colors[0], defaultSize, 1)
                      }
                      className="mt-2 w-full bg-[var(--color-ink)] border border-[var(--color-border-strong)] py-1.5 font-mono-tag text-[10px] font-bold text-[var(--color-bone)] hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-ink)] transition-colors"
                    >
                      Add ({defaultSize})
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SCENE 5: CHECKOUT COUNTER → STREET EXIT */}
        <section
          aria-label="Checkout Counter and Street Exit"
          style={{
            opacity: op5,
            pointerEvents: op5 > 0.3 ? "auto" : "none",
          }}
          className="absolute inset-x-0 top-14 bottom-0 mx-auto flex max-w-4xl flex-col items-center justify-center px-6 text-center"
        >
          <div className="w-full border border-[var(--color-border-strong)] bg-[var(--color-ink)]/90 backdrop-blur-md p-8 sm:p-12 shadow-[var(--shadow-brutal)]">
            <span className="font-mono-tag text-[10px] text-[var(--color-accent)]">
              CHECKOUT COUNTER → MERCER ST. EXIT
            </span>
            <h2 className="mt-2 font-display text-5xl sm:text-7xl leading-[0.9] text-[var(--color-bone)]">
              READY TO CHECK OUT?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-xs sm:text-sm text-[var(--color-concrete)]">
              {isHydrated && cartCount > 0
                ? `You have ${cartCount} item${
                    cartCount === 1 ? "" : "s"
                  } in your bag ($${cartSubtotal.toFixed(
                    2
                  )}). Lock in your drop before leaving the warehouse.`
                : "Your bag is currently empty. Step into the full archive or explore today's limited drops."}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              {isHydrated && cartCount > 0 ? (
                <Link
                  href="/checkout"
                  data-cursor="add"
                  className="inline-flex h-12 items-center gap-2 bg-[var(--color-accent)] px-7 font-mono-tag text-xs font-bold text-[var(--color-accent-ink)] hover:opacity-90 transition-opacity"
                >
                  <Zap className="h-3.5 w-3.5" />
                  Proceed to Checkout (${cartSubtotal.toFixed(2)})
                </Link>
              ) : (
                <Link
                  href="/shop"
                  className="inline-flex h-12 items-center gap-2 bg-[var(--color-accent)] px-7 font-mono-tag text-xs font-bold text-[var(--color-accent-ink)] hover:opacity-90 transition-opacity"
                >
                  Enter Full Shop
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}

              <Link
                href="/account"
                className="inline-flex h-12 items-center gap-2 border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-6 font-mono-tag text-xs font-bold text-[var(--color-bone)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
              >
                Track Orders
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
