"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Lock,
  CreditCard,
  Truck,
  CheckCircle2,
  ArrowLeft,
  Tag,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { StoreShell } from "@/components/StoreShell";
import { useStore } from "@/context/StoreContext";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartSubtotal, placeOrder, isHydrated } = useStore();

  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [street, setStreet] = useState("");
  const [apartment, setApartment] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("United States");

  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">(
    "standard"
  );
  const [paymentMethod, setPaymentMethod] = useState<
    "card" | "express_pay" | "cod"
  >("card");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const discountRate = appliedPromo === "KAVEN10" ? 0.1 : 0;
  const discount = Number((cartSubtotal * discountRate).toFixed(2));
  const discountedSubtotal = Math.max(0, cartSubtotal - discount);
  const shippingCost =
    shippingMethod === "express" ? 18 : discountedSubtotal >= 75 ? 0 : 8;
  const tax = Number((discountedSubtotal * 0.08).toFixed(2));
  const total = Number((discountedSubtotal + shippingCost + tax).toFixed(2));

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === "KAVEN10") {
      setAppliedPromo("KAVEN10");
      setPromoError(null);
    } else {
      setPromoError("Invalid code. Try KAVEN10 for 10% off.");
    }
  };

  const formatCardNumber = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) {
      return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    return digits;
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (cart.length === 0) {
      setFormError("Your bag is empty.");
      return;
    }

    if (paymentMethod === "card") {
      const cleanCard = cardNumber.replace(/\s/g, "");
      if (cleanCard.length < 12 || cardExpiry.length < 4 || cardCvc.length < 3) {
        setFormError("Please enter valid card details to complete checkout.");
        return;
      }
    }

    setIsSubmitting(true);
    const cleanCard = cardNumber.replace(/\s/g, "");
    const last4 =
      paymentMethod === "card"
        ? cleanCard.slice(-4) || "4242"
        : paymentMethod === "express_pay"
        ? "EXP"
        : "COD";

    setTimeout(() => {
      const order = placeOrder({
        shippingAddress: {
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          street: street.trim(),
          apartment: apartment.trim() || undefined,
          city: city.trim(),
          state: state.trim(),
          postalCode: postalCode.trim(),
          country,
        },
        shippingMethod,
        paymentMethod,
        paymentLast4: last4,
        promoCode: appliedPromo || undefined,
        discountRate,
      });
      router.push(`/order-confirmation/${order.id}`);
    }, 550);
  };

  const inputCls =
    "h-11 w-full border border-[var(--color-border-strong)] bg-[var(--color-ink)] px-3.5 text-sm text-[var(--color-bone)] placeholder:text-[var(--color-concrete)] focus:border-[var(--color-accent)] focus:outline-none transition-colors";

  if (!isHydrated) {
    return (
      <StoreShell>
        <div className="mx-auto max-w-6xl px-4 py-20 text-center font-mono-tag text-xs text-[var(--color-concrete)]">
          LOADING CHECKOUT COUNTER...
        </div>
      </StoreShell>
    );
  }

  if (cart.length === 0) {
    return (
      <StoreShell>
        <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
          <div className="flex h-16 w-16 items-center justify-center border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-accent)]">
            <ShoppingBag className="h-7 w-7" strokeWidth={1.5} />
          </div>
          <h1 className="mt-5 font-display text-4xl text-[var(--color-bone)]">
            YOUR BAG IS EMPTY
          </h1>
          <p className="mt-2 text-sm text-[var(--color-concrete)]">
            Add an archive piece from the KAVEN warehouse before heading to
            checkout.
          </p>
          <Link
            href="/shop"
            className="mt-7 inline-flex h-11 items-center bg-[var(--color-accent)] px-7 font-mono-tag text-xs font-bold text-[var(--color-accent-ink)] hover:opacity-90 transition-opacity"
          >
            Browse Archive
          </Link>
        </div>
      </StoreShell>
    );
  }

  return (
    <StoreShell>
      <div className="bg-[var(--color-surface)] border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 font-mono-tag text-[10px] text-[var(--color-concrete)] hover:text-[var(--color-accent)] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to Racks
          </Link>
          <div className="mt-3 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <h1 className="font-display text-4xl sm:text-5xl text-[var(--color-bone)]">
              CHECKOUT COUNTER
            </h1>
            <div className="inline-flex items-center gap-1.5 font-mono-tag text-[10px] text-[var(--color-accent)]">
              <Lock className="h-3.5 w-3.5" />
              <span>256-BIT ENCRYPTED ORDER</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Checkout Form */}
          <form
            id="checkout-form"
            onSubmit={handleSubmitOrder}
            className="lg:col-span-7 space-y-6"
          >
            {/* 1. Contact */}
            <section className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
              <h2 className="font-mono-tag text-xs font-bold text-[var(--color-accent)]">
                01 // CONTACT INFORMATION
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block font-mono-tag text-[10px] text-[var(--color-bone-muted)] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block font-mono-tag text-[10px] text-[var(--color-bone-muted)] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Mercer"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block font-mono-tag text-[10px] text-[var(--color-bone-muted)] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 234-5678"
                    className={inputCls}
                  />
                </div>
              </div>
            </section>

            {/* 2. Shipping Address */}
            <section className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
              <h2 className="font-mono-tag text-xs font-bold text-[var(--color-accent)]">
                02 // SHIPPING ADDRESS
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block font-mono-tag text-[10px] text-[var(--color-bone-muted)] mb-1.5">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    placeholder="420 Mercer Street"
                    className={inputCls}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-mono-tag text-[10px] text-[var(--color-bone-muted)] mb-1.5">
                    Apartment, Suite, Unit (Optional)
                  </label>
                  <input
                    type="text"
                    value={apartment}
                    onChange={(e) => setApartment(e.target.value)}
                    placeholder="Apt 4B"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block font-mono-tag text-[10px] text-[var(--color-bone-muted)] mb-1.5">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="New York"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block font-mono-tag text-[10px] text-[var(--color-bone-muted)] mb-1.5">
                    State / Province *
                  </label>
                  <input
                    type="text"
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    placeholder="NY"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block font-mono-tag text-[10px] text-[var(--color-bone-muted)] mb-1.5">
                    Postal Code *
                  </label>
                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="10013"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block font-mono-tag text-[10px] text-[var(--color-bone-muted)] mb-1.5">
                    Country *
                  </label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className={inputCls}
                  >
                    <option>United States</option>
                    <option>Canada</option>
                    <option>United Kingdom</option>
                    <option>India</option>
                    <option>Germany</option>
                    <option>Australia</option>
                  </select>
                </div>
              </div>
            </section>

            {/* 3. Delivery Speed */}
            <section className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
              <h2 className="font-mono-tag text-xs font-bold text-[var(--color-accent)]">
                03 // SHIPPING METHOD
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setShippingMethod("standard")}
                  className={`flex items-start justify-between border p-4 text-left transition-all ${
                    shippingMethod === "standard"
                      ? "border-[var(--color-accent)] bg-[var(--color-ink)]"
                      : "border-[var(--color-border)] hover:border-[var(--color-border-strong)]"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <Truck className="h-4 w-4 text-[var(--color-accent)]" />
                      <span className="font-mono-tag text-xs font-bold text-[var(--color-bone)]">
                        Standard
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[var(--color-concrete)]">
                      3–5 business days
                    </p>
                  </div>
                  <span className="font-mono-tag text-xs font-bold text-[var(--color-accent)]">
                    {discountedSubtotal >= 75 ? "FREE" : "$8.00"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setShippingMethod("express")}
                  className={`flex items-start justify-between border p-4 text-left transition-all ${
                    shippingMethod === "express"
                      ? "border-[var(--color-accent)] bg-[var(--color-ink)]"
                      : "border-[var(--color-border)] hover:border-[var(--color-border-strong)]"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-[var(--color-accent)]" />
                      <span className="font-mono-tag text-xs font-bold text-[var(--color-bone)]">
                        Express Air
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[var(--color-concrete)]">
                      Guaranteed 2 business days
                    </p>
                  </div>
                  <span className="font-mono-tag text-xs font-bold text-[var(--color-bone)]">
                    $18.00
                  </span>
                </button>
              </div>
            </section>

            {/* 4. Payment */}
            <section className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
              <h2 className="font-mono-tag text-xs font-bold text-[var(--color-accent)]">
                04 // PAYMENT DETAILS
              </h2>

              <div className="mt-4 flex flex-wrap gap-2.5">
                {[
                  { id: "card", label: "Credit / Debit Card" },
                  { id: "express_pay", label: "Express Wallet" },
                  { id: "cod", label: "Cash on Delivery" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setPaymentMethod(opt.id as "card" | "express_pay" | "cod")
                    }
                    className={`border px-4 py-2 font-mono-tag text-[10px] font-bold transition-all ${
                      paymentMethod === opt.id
                        ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
                        : "border-[var(--color-border-strong)] bg-[var(--color-ink)] text-[var(--color-bone)] hover:border-[var(--color-bone)]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {paymentMethod === "card" && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2"
                >
                  <div className="sm:col-span-2">
                    <label className="block font-mono-tag text-[10px] text-[var(--color-bone-muted)] mb-1.5">
                      Card Number *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        inputMode="numeric"
                        value={cardNumber}
                        onChange={(e) =>
                          setCardNumber(formatCardNumber(e.target.value))
                        }
                        placeholder="4242 4242 4242 4242"
                        className={`${inputCls} pl-10 font-mono`}
                      />
                      <CreditCard className="absolute left-3.5 top-3 h-4 w-4 text-[var(--color-concrete)]" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-mono-tag text-[10px] text-[var(--color-bone-muted)] mb-1.5">
                      Expiry Date (MM/YY) *
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={cardExpiry}
                      onChange={(e) =>
                        setCardExpiry(formatExpiry(e.target.value))
                      }
                      placeholder="09/28"
                      className={`${inputCls} font-mono`}
                    />
                  </div>
                  <div>
                    <label className="block font-mono-tag text-[10px] text-[var(--color-bone-muted)] mb-1.5">
                      Security Code (CVC) *
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={4}
                      value={cardCvc}
                      onChange={(e) =>
                        setCardCvc(e.target.value.replace(/\D/g, ""))
                      }
                      placeholder="842"
                      className={`${inputCls} font-mono`}
                    />
                  </div>
                </motion.div>
              )}

              {paymentMethod === "express_pay" && (
                <p className="mt-4 border border-[var(--color-border)] bg-[var(--color-ink)] p-4 text-xs text-[var(--color-concrete)]">
                  Express Wallet selected — order verifies immediately upon
                  submission.
                </p>
              )}

              {paymentMethod === "cod" && (
                <p className="mt-4 border border-[var(--color-border)] bg-[var(--color-ink)] p-4 text-xs text-[var(--color-concrete)]">
                  Pay via cash or mobile terminal when your courier arrives.
                </p>
              )}

              {formError && (
                <p className="mt-4 border border-red-500/40 bg-red-950/40 px-3.5 py-2.5 text-xs font-medium text-red-300">
                  {formError}
                </p>
              )}
            </section>
          </form>

          {/* Right Order Summary Sidebar */}
          <aside className="lg:col-span-5">
            <div className="sticky top-24 border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-6 sm:p-8 shadow-[var(--shadow-brutal)]">
              <h2 className="font-mono-tag text-xs font-bold text-[var(--color-accent)]">
                ORDER SUMMARY
              </h2>

              <ul className="mt-5 divide-y divide-[var(--color-border)] max-h-72 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <li key={item.id} className="flex items-center gap-3.5 py-3">
                    <div className="relative h-16 w-14 shrink-0 overflow-hidden border border-[var(--color-border)] bg-[var(--color-ink)]">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="56px"
                        className="grade-shop-photo object-cover"
                      />
                      <span className="absolute right-0 top-0 flex h-5 w-5 items-center justify-center bg-[var(--color-accent)] font-mono-tag text-[10px] font-bold text-[var(--color-accent-ink)]">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="truncate font-heading text-xs font-bold text-[var(--color-bone)]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 font-mono-tag text-[10px] text-[var(--color-concrete)]">
                        {item.selectedColor.name} · SZ {item.selectedSize}
                      </p>
                    </div>
                    <span className="font-mono-tag text-xs font-bold text-[var(--color-bone)]">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Promo Code */}
              <form
                onSubmit={handleApplyPromo}
                className="mt-5 flex gap-2 border-t border-[var(--color-border)] pt-5"
              >
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-3 h-3.5 w-3.5 text-[var(--color-concrete)]" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="PROMO CODE (TRY KAVEN10)"
                    className="h-10 w-full border border-[var(--color-border-strong)] bg-[var(--color-ink)] pl-8 pr-3 font-mono-tag text-[10px] text-[var(--color-bone)] placeholder:text-[var(--color-concrete)] focus:border-[var(--color-accent)] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="h-10 border border-[var(--color-border-strong)] bg-[var(--color-ink)] px-4 font-mono-tag text-[10px] font-bold text-[var(--color-bone)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
                >
                  Apply
                </button>
              </form>

              {appliedPromo && (
                <p className="mt-2 flex items-center gap-1.5 font-mono-tag text-[10px] text-[var(--color-accent)]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  CODE {appliedPromo} APPLIED (10% OFF)
                </p>
              )}
              {promoError && (
                <p className="mt-2 text-xs text-red-400">{promoError}</p>
              )}

              {/* Totals */}
              <div className="mt-5 space-y-2.5 border-t border-[var(--color-border)] pt-5 font-mono-tag text-[11px]">
                <div className="flex justify-between text-[var(--color-bone-muted)]">
                  <span>Subtotal</span>
                  <span>${cartSubtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[var(--color-accent)]">
                    <span>Promo ({appliedPromo})</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[var(--color-bone-muted)]">
                  <span>Shipping</span>
                  <span>
                    {shippingCost === 0 ? "FREE" : `$${shippingCost.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-[var(--color-bone-muted)]">
                  <span>Est. Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t border-[var(--color-border)] pt-3 text-base font-bold text-[var(--color-bone)]">
                  <span>Total</span>
                  <span className="text-[var(--color-accent)]">${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="submit"
                form="checkout-form"
                disabled={isSubmitting}
                className="mt-6 flex h-12 w-full items-center justify-center gap-2 bg-[var(--color-accent)] font-mono-tag text-xs font-bold text-[var(--color-accent-ink)] transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {isSubmitting
                  ? "CONFIRMING ORDER..."
                  : `PLACE ORDER · $${total.toFixed(2)}`}
              </button>
            </div>
          </aside>
        </div>
      </div>
    </StoreShell>
  );
}
