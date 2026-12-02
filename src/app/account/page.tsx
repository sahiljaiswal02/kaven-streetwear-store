"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Package, Heart, ArrowRight } from "lucide-react";
import { StoreShell } from "@/components/StoreShell";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/catalog";

export default function AccountPage() {
  const { orders, wishlist, isHydrated } = useStore();
  const [tab, setTab] = useState<"orders" | "wishlist">("orders");

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <StoreShell>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-10">
        <p className="font-mono-tag text-[10px] font-bold text-[var(--color-accent)]">
          CLIENT ARCHIVE // ACCOUNT
        </p>
        <h1 className="mt-1.5 font-display text-4xl sm:text-5xl text-[var(--color-bone)]">
          ORDERS & SAVED RACK
        </h1>

        <div className="mt-7 flex gap-2 border-b border-[var(--color-border)] pb-4">
          <button
            type="button"
            onClick={() => setTab("orders")}
            className={`inline-flex items-center gap-2 border px-5 py-2 font-mono-tag text-[10px] font-bold transition-colors ${
              tab === "orders"
                ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
                : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-bone-muted)] hover:text-[var(--color-bone)]"
            }`}
          >
            <Package className="h-3.5 w-3.5" />
            Order History ({isHydrated ? orders.length : 0})
          </button>

          <button
            type="button"
            onClick={() => setTab("wishlist")}
            className={`inline-flex items-center gap-2 border px-5 py-2 font-mono-tag text-[10px] font-bold transition-colors ${
              tab === "wishlist"
                ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
                : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-bone-muted)] hover:text-[var(--color-bone)]"
            }`}
          >
            <Heart className="h-3.5 w-3.5" />
            Saved Wishlist ({isHydrated ? savedProducts.length : 0})
          </button>
        </div>

        {tab === "orders" ? (
          <div className="mt-8">
            {!isHydrated || orders.length === 0 ? (
              <div className="border border-[var(--color-border)] bg-[var(--color-surface)] p-12 text-center">
                <p className="font-heading text-base font-bold text-[var(--color-bone)]">
                  No orders placed yet
                </p>
                <p className="mt-1 text-xs text-[var(--color-concrete)]">
                  Place an order at checkout and your tracking and receipt will
                  appear here.
                </p>
                <Link
                  href="/shop"
                  className="mt-5 inline-flex items-center gap-2 bg-[var(--color-accent)] px-6 py-2.5 font-mono-tag text-xs font-bold text-[var(--color-accent-ink)]"
                >
                  Explore Racks
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : (
              <div className="space-y-5">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border)] pb-4">
                      <div>
                        <p className="font-mono-tag text-xs font-bold text-[var(--color-bone)]">
                          Order {order.id}
                        </p>
                        <p className="mt-0.5 font-mono-tag text-[10px] text-[var(--color-concrete)]">
                          Placed{" "}
                          {new Date(order.createdAt).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            }
                          )}{" "}
                          · Est. Delivery {order.estimatedDelivery}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="border border-[var(--color-accent)] bg-[var(--color-ink)] px-3 py-1 font-mono-tag text-[10px] font-bold text-[var(--color-accent)]">
                          {order.status}
                        </span>
                        <span className="font-mono-tag text-sm font-bold text-[var(--color-bone)]">
                          ${order.total.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-4">
                      {order.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-3 border border-[var(--color-border)] bg-[var(--color-ink)] p-2.5 pr-4"
                        >
                          <div className="relative h-14 w-12 overflow-hidden bg-[var(--color-surface)]">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              sizes="48px"
                              className="grade-shop-photo object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-heading text-xs font-bold text-[var(--color-bone)]">
                              {item.name}
                            </p>
                            <p className="font-mono-tag text-[10px] text-[var(--color-concrete)]">
                              {item.selectedColor.name} · {item.selectedSize} ×{" "}
                              {item.quantity}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex justify-end">
                      <Link
                        href={`/order-confirmation/${order.id}`}
                        className="font-mono-tag text-[10px] font-bold text-[var(--color-accent)] hover:underline"
                      >
                        View Full Receipt →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="mt-8">
            {savedProducts.length === 0 ? (
              <div className="border border-[var(--color-border)] bg-[var(--color-surface)] p-12 text-center">
                <p className="font-heading text-base font-bold text-[var(--color-bone)]">
                  Your saved rack is empty
                </p>
                <p className="mt-1 text-xs text-[var(--color-concrete)]">
                  Tap the heart icon on any piece to save it here.
                </p>
                <Link
                  href="/shop"
                  className="mt-5 inline-flex items-center gap-2 bg-[var(--color-accent)] px-6 py-2.5 font-mono-tag text-xs font-bold text-[var(--color-accent-ink)]"
                >
                  Browse Archive
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
                {savedProducts.map((product, idx) => (
                  <ProductCard key={product.id} product={product} index={idx} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </StoreShell>
  );
}
