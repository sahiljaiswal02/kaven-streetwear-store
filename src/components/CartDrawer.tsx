"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight, Truck } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";

const FREE_SHIPPING_THRESHOLD = 75;

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    closeCart,
    cartSubtotal,
    cartCount,
    updateQuantity,
    removeFromCart,
  } = useStore();

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - cartSubtotal
  );
  const progressPct = Math.min(
    100,
    (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100
  );

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-[var(--color-border-strong)] bg-[var(--color-ink)] text-[var(--color-bone)] shadow-[var(--shadow-brutal)]"
            aria-label="Shopping Bag"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--color-border)] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-[var(--color-accent)]" />
                <h2 className="font-mono-tag text-xs font-bold text-[var(--color-bone)]">
                  YOUR BAG ({cartCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="flex h-8 w-8 items-center justify-center border border-[var(--color-border)] text-[var(--color-bone-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
                aria-label="Close bag"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div className="bg-[var(--color-surface)] px-6 py-3.5 border-b border-[var(--color-border)]">
              <div className="flex items-center gap-2 font-mono-tag text-[10px] text-[var(--color-bone-muted)]">
                <Truck className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                {remainingForFreeShipping > 0 ? (
                  <span>
                    ADD{" "}
                    <strong className="text-[var(--color-accent)]">
                      ${remainingForFreeShipping.toFixed(2)}
                    </strong>{" "}
                    FOR FREE WAREHOUSE SHIPPING
                  </span>
                ) : (
                  <span className="text-[var(--color-accent)]">
                    FREE WAREHOUSE SHIPPING UNLOCKED
                  </span>
                )}
              </div>
              <div className="mt-2 h-1 w-full overflow-hidden bg-[var(--color-ink)]">
                <motion.div
                  initial={false}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="h-full bg-[var(--color-accent)]"
                />
              </div>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="flex h-14 w-14 items-center justify-center border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-concrete)]">
                    <ShoppingBag className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <p className="mt-4 font-heading text-base font-bold text-[var(--color-bone)]">
                    BAG IS EMPTY
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-[var(--color-concrete)]">
                    Walk the racks or browse our curated archive drops.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="mt-6 inline-flex items-center gap-2 bg-[var(--color-accent)] px-6 py-2.5 font-mono-tag text-xs font-bold text-[var(--color-accent-ink)] hover:opacity-90 transition-opacity"
                  >
                    Shop Archive
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[var(--color-border)]">
                  {cart.map((item) => (
                    <motion.li
                      layout
                      key={item.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="flex gap-4 py-4 first:pt-0"
                    >
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={closeCart}
                        className="relative h-24 w-20 shrink-0 overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]"
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="grade-shop-photo object-cover"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              href={`/product/${item.slug}`}
                              onClick={closeCart}
                              className="font-heading text-sm font-bold text-[var(--color-bone)] hover:text-[var(--color-accent)]"
                            >
                              {item.name}
                            </Link>
                            <div className="mt-1 flex items-center gap-2 font-mono-tag text-[10px] text-[var(--color-concrete)]">
                              <span className="inline-flex items-center gap-1">
                                <span
                                  className="inline-block h-2 w-2 rounded-full border border-white/25"
                                  style={{
                                    backgroundColor: item.selectedColor.hex,
                                  }}
                                />
                                {item.selectedColor.name}
                              </span>
                              <span>·</span>
                              <span>SZ {item.selectedSize}</span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            className="p-1 text-[var(--color-concrete)] hover:text-[var(--color-accent)] transition-colors"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[var(--color-border-strong)] bg-[var(--color-surface)]">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1)
                              }
                              className="flex h-7 w-7 items-center justify-center text-[var(--color-bone)] hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-ink)] transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-7 text-center font-mono-tag text-xs font-bold text-[var(--color-bone)]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                              className="flex h-7 w-7 items-center justify-center text-[var(--color-bone)] hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-ink)] transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="font-mono-tag text-xs font-bold text-[var(--color-accent)]">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Checkout CTA */}
            {cart.length > 0 && (
              <div className="border-t border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tag text-xs text-[var(--color-concrete)]">
                    SUBTOTAL
                  </span>
                  <span className="font-mono-tag text-base font-bold text-[var(--color-bone)]">
                    ${cartSubtotal.toFixed(2)}
                  </span>
                </div>
                <p className="mt-1 font-mono-tag text-[10px] text-[var(--color-concrete)]">
                  TAXES & SHIPPING CALCULATED AT CHECKOUT.
                </p>

                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="flex h-11 w-full items-center justify-center gap-2 bg-[var(--color-accent)] font-mono-tag text-xs font-bold text-[var(--color-accent-ink)] transition-opacity hover:opacity-90"
                  >
                    Proceed to Checkout
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={closeCart}
                    className="h-9 w-full font-mono-tag text-[11px] text-[var(--color-concrete)] hover:text-[var(--color-bone)] transition-colors"
                  >
                    Continue Walkthrough
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
