"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, User, ShoppingBag, Menu, X, Check } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";

const NAV_LINKS = [
  { href: "/", label: "Walkthrough" },
  { href: "/shop", label: "Shop" },
  { href: "/collection", label: "Drops" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  const {
    cartCount,
    openCart,
    openSearch,
    toastMessage,
    isHydrated,
    orders,
  } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "bg-[var(--color-ink)]/92 backdrop-blur-md border-b border-[var(--color-border)]"
            : "bg-[var(--color-ink)]/85 backdrop-blur-sm border-b border-[var(--color-border)]"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Left: Mobile Menu + Brand */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center border border-[var(--color-border)] text-[var(--color-bone)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors md:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-4 w-4" strokeWidth={1.75} />
            </button>

            <Link
              href="/"
              className="flex items-center gap-2.5 group"
            >
              <span className="font-display text-2xl tracking-[0.06em] text-[var(--color-bone)] group-hover:text-[var(--color-accent)] transition-colors">
                KAVEN
              </span>
              <span className="hidden sm:inline-block font-mono-tag border border-[var(--color-border)] px-1.5 py-0.5 text-[9px] text-[var(--color-concrete)]">
                ARCHIVE // 01
              </span>
            </Link>
          </div>

          {/* Center: Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 font-mono-tag text-[11px] font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-[var(--color-accent)]"
                      : "text-[var(--color-bone-muted)] hover:text-[var(--color-bone)]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[var(--color-accent)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Utility Icons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openSearch}
              className="inline-flex h-9 w-9 items-center justify-center border border-[var(--color-border)] text-[var(--color-bone)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
              aria-label="Search products"
            >
              <Search className="h-4 w-4" strokeWidth={1.75} />
            </button>

            <Link
              href="/account"
              className="relative inline-flex h-9 w-9 items-center justify-center border border-[var(--color-border)] text-[var(--color-bone)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
              aria-label="Account and orders"
            >
              <User className="h-4 w-4" strokeWidth={1.75} />
              {isHydrated && orders.length > 0 && (
                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
              )}
            </Link>

            <button
              type="button"
              onClick={openCart}
              data-cursor="add"
              className="relative inline-flex h-9 items-center gap-2 border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 text-[var(--color-bone)] hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-ink)] transition-colors"
              aria-label="Open shopping bag"
            >
              <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span className="font-mono-tag text-[10px] font-bold">
                BAG ({isHydrated ? cartCount : 0})
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs md:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 left-0 z-50 w-72 border-r border-[var(--color-border)] bg-[var(--color-ink)] p-6 shadow-2xl md:hidden flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[var(--color-border)]">
                  <span className="font-display text-2xl tracking-wider text-[var(--color-bone)]">
                    KAVEN
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="border border-[var(--color-border)] p-1.5 text-[var(--color-bone)] hover:border-[var(--color-accent)]"
                    aria-label="Close menu"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <nav className="mt-6 flex flex-col gap-2">
                  {NAV_LINKS.map((link) => {
                    const active =
                      link.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={`px-3.5 py-2.5 font-mono-tag text-xs font-semibold transition-colors border ${
                          active
                            ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
                            : "border-transparent text-[var(--color-bone-muted)] hover:border-[var(--color-border)] hover:text-[var(--color-bone)]"
                        }`}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </nav>
              </div>
              <div className="pt-6 border-t border-[var(--color-border)] flex flex-col gap-2">
                <Link
                  href="/account"
                  onClick={() => setMobileOpen(false)}
                  className="border border-[var(--color-border-strong)] px-4 py-2.5 text-center font-mono-tag text-xs font-semibold text-[var(--color-bone)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
                >
                  Orders & Wishlist
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Bottom Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-5 right-5 z-[80] flex items-center gap-2.5 border border-[var(--color-accent)] bg-[var(--color-ink)] px-4 py-2.5 font-mono-tag text-[11px] font-semibold text-[var(--color-bone)] shadow-[var(--shadow-brutal)]"
          >
            <span className="flex h-4 w-4 items-center justify-center bg-[var(--color-accent)] text-[var(--color-accent-ink)]">
              <Check className="h-2.5 w-2.5" strokeWidth={3} />
            </span>
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
