"use client";

import React, { Suspense } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { CartDrawer } from "./CartDrawer";
import { SearchModal } from "./SearchModal";
import { QuickViewModal } from "./QuickViewModal";
import { PageTransition } from "./PageTransition";

export function StoreShell({
  children,
  hideChrome = false,
}: {
  children: React.ReactNode;
  hideChrome?: boolean;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-ink)] text-[var(--color-bone)]">
      {!hideChrome && (
        <Suspense
          fallback={
            <div className="h-16 w-full border-b border-[var(--color-border)] bg-[var(--color-ink)]" />
          }
        >
          <Navbar />
        </Suspense>
      )}
      <main className="flex-1">
        {hideChrome ? children : <PageTransition>{children}</PageTransition>}
      </main>
      {!hideChrome && <Footer />}
      <CartDrawer />
      <SearchModal />
      <QuickViewModal />
    </div>
  );
}
