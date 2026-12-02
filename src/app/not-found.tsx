import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreShell } from "@/components/StoreShell";

export default function NotFoundPage() {
  return (
    <StoreShell>
      <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 py-20 text-center">
        <span className="tape-strip px-3 py-1 font-mono-tag text-[10px] font-bold text-[var(--color-accent)]">
          ERROR // 404 ARCHIVE MISS
        </span>
        <h1 className="mt-4 font-display text-[clamp(5rem,18vw,11rem)] leading-[0.86] text-[var(--color-bone)]">
          404
        </h1>
        <p className="mt-4 max-w-md text-sm text-[var(--color-concrete)]">
          That rack or drop has moved out of the warehouse. Step back into the
          3D entrance or browse live stock.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 bg-[var(--color-accent)] px-6 font-mono-tag text-xs font-bold text-[var(--color-accent-ink)]"
          >
            Back to Entrance
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/shop"
            className="inline-flex h-11 items-center gap-2 border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-6 font-mono-tag text-xs font-bold text-[var(--color-bone)] hover:border-[var(--color-accent)]"
          >
            Browse All Racks
          </Link>
        </div>
      </div>
    </StoreShell>
  );
}
