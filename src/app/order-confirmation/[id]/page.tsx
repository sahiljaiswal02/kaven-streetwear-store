"use client";

import React, { Suspense, use } from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, Package, ArrowRight, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { StoreShell } from "@/components/StoreShell";
import { useStore } from "@/context/StoreContext";

function OrderConfirmationContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { orders, isHydrated } = useStore();

  const order = orders.find((o) => o.id === id) || orders[0];

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center font-mono-tag text-xs text-[var(--color-concrete)]">
        LOADING RECEIPT...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-display text-4xl text-[var(--color-bone)]">
          ORDER NOT FOUND
        </h1>
        <p className="mt-2 text-sm text-[var(--color-concrete)]">
          We couldn&apos;t locate order {id} in this session.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex h-11 items-center bg-[var(--color-accent)] px-7 font-mono-tag text-xs font-bold text-[var(--color-accent-ink)]"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-6 sm:p-10 shadow-[var(--shadow-brutal)]"
      >
        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center bg-[var(--color-accent)] text-[var(--color-accent-ink)]">
            <CheckCircle2 className="h-7 w-7" />
          </div>

          <p className="mt-4 font-mono-tag text-[10px] font-bold text-[var(--color-accent)]">
            ORDER CONFIRMED // RECEIPT
          </p>
          <h1 className="mt-1.5 font-display text-4xl sm:text-5xl text-[var(--color-bone)]">
            THANK YOU, {order.shippingAddress.fullName}
          </h1>
          <p className="mt-2 text-sm text-[var(--color-concrete)]">
            Order{" "}
            <strong className="font-mono-tag text-[var(--color-bone)]">
              {order.id}
            </strong>{" "}
            is locked in. Summary dispatched to{" "}
            <span className="text-[var(--color-bone)]">
              {order.shippingAddress.email}
            </span>
            .
          </p>
        </div>

        {/* Delivery & Address Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="border border-[var(--color-border)] bg-[var(--color-ink)] p-4">
            <div className="flex items-center gap-2 font-mono-tag text-[10px] font-bold text-[var(--color-accent)]">
              <Package className="h-4 w-4" />
              <span>Estimated Delivery</span>
            </div>
            <p className="mt-2 font-heading text-sm font-bold text-[var(--color-bone)]">
              {order.estimatedDelivery}
            </p>
            <p className="mt-0.5 text-xs text-[var(--color-concrete)]">
              {order.shippingMethod === "express"
                ? "Express 2-Day Air"
                : "Standard Tracked Delivery"}
            </p>
          </div>

          <div className="border border-[var(--color-border)] bg-[var(--color-ink)] p-4">
            <div className="flex items-center gap-2 font-mono-tag text-[10px] font-bold text-[var(--color-accent)]">
              <MapPin className="h-4 w-4" />
              <span>Shipping To</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--color-bone-muted)]">
              {order.shippingAddress.street}
              {order.shippingAddress.apartment
                ? `, ${order.shippingAddress.apartment}`
                : ""}
              <br />
              {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
              {order.shippingAddress.postalCode}
              <br />
              {order.shippingAddress.country}
            </p>
          </div>
        </div>

        {/* Items */}
        <div className="mt-8 border-t border-[var(--color-border)] pt-6">
          <h2 className="font-mono-tag text-[10px] font-bold text-[var(--color-concrete)]">
            ITEMS ORDERED ({order.items.reduce((s, i) => s + i.quantity, 0)})
          </h2>
          <ul className="mt-4 divide-y divide-[var(--color-border)]">
            {order.items.map((item) => (
              <li key={item.id} className="flex items-center gap-4 py-3">
                <div className="relative h-16 w-14 shrink-0 overflow-hidden border border-[var(--color-border)] bg-[var(--color-ink)]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="56px"
                    className="grade-shop-photo object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-heading text-sm font-bold text-[var(--color-bone)]">
                    {item.name}
                  </p>
                  <p className="font-mono-tag text-[10px] text-[var(--color-concrete)]">
                    {item.selectedColor.name} · SZ {item.selectedSize} · QTY{" "}
                    {item.quantity}
                  </p>
                </div>
                <span className="font-mono-tag text-sm font-bold text-[var(--color-bone)]">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Receipt Totals */}
        <div className="mt-6 space-y-2 border-t border-[var(--color-border)] pt-5 font-mono-tag text-xs">
          <div className="flex justify-between text-[var(--color-bone-muted)]">
            <span>Subtotal</span>
            <span>${order.subtotal.toFixed(2)}</span>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-[var(--color-accent)]">
              <span>Discount ({order.promoCode})</span>
              <span>-${order.discount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between text-[var(--color-bone-muted)]">
            <span>Shipping</span>
            <span>
              {order.shippingCost === 0
                ? "FREE"
                : `$${order.shippingCost.toFixed(2)}`}
            </span>
          </div>
          <div className="flex justify-between text-[var(--color-bone-muted)]">
            <span>Tax</span>
            <span>${order.tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between border-t border-[var(--color-border)] pt-3 text-base font-bold text-[var(--color-bone)]">
            <span>Total Paid</span>
            <span className="text-[var(--color-accent)]">
              ${order.total.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/account"
            className="flex h-11 flex-1 items-center justify-center border border-[var(--color-border-strong)] font-mono-tag text-xs font-bold text-[var(--color-bone)] hover:border-[var(--color-accent)] transition-colors"
          >
            View Order History
          </Link>
          <Link
            href="/shop"
            className="flex h-11 flex-1 items-center justify-center gap-2 bg-[var(--color-accent)] font-mono-tag text-xs font-bold text-[var(--color-accent-ink)] hover:opacity-90 transition-opacity"
          >
            Back to Racks
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export default function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <StoreShell>
      <Suspense
        fallback={
          <div className="mx-auto max-w-3xl px-4 py-20 text-center font-mono-tag text-xs text-[var(--color-concrete)]">
            LOADING RECEIPT...
          </div>
        }
      >
        <OrderConfirmationContent params={params} />
      </Suspense>
    </StoreShell>
  );
}
