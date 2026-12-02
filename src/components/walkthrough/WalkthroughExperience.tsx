"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PreloaderShutter } from "./PreloaderShutter";
import { WalkthroughHud } from "./WalkthroughHud";
import { MobileWalkthrough } from "./MobileWalkthrough";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchModal } from "@/components/SearchModal";
import { QuickViewModal } from "@/components/QuickViewModal";
import { SHOP_IMAGES } from "@/lib/shopImages";

gsap.registerPlugin(ScrollTrigger);

// Lazy-load Three.js canvas on desktop only so mobile never downloads WebGL bundle
const ShopThreeCanvas = dynamic(
  () => import("./ShopThreeCanvas").then((mod) => mod.ShopThreeCanvas),
  { ssr: false }
);

export function WalkthroughExperience() {
  const [mode, setMode] = useState<
    "detecting" | "desktop3d" | "mobile" | "reduced"
  >("detecting");
  const [shutterOpened, setShutterOpened] = useState(false);
  const [progress, setProgress] = useState(0);

  const progressRef = useRef(0);
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const checkMode = () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) {
        setMode("reduced");
        return;
      }
      if (window.innerWidth < 768) {
        setMode("mobile");
        return;
      }
      setMode("desktop3d");
    };

    const initTimer = setTimeout(checkMode, 0);
    window.addEventListener("resize", checkMode);
    return () => {
      clearTimeout(initTimer);
      window.removeEventListener("resize", checkMode);
    };
  }, []);

  // Stream Scenes 2-5 assets silently after Scene 0-1 shutter opens
  useEffect(() => {
    if (!shutterOpened || mode !== "desktop3d") return;
    const deferredUrls = [
      SHOP_IMAGES.rackLeft.url,
      SHOP_IMAGES.rackRight.url,
      SHOP_IMAGES.wallDenim.url,
      SHOP_IMAGES.wallSneakers.url,
      SHOP_IMAGES.wallJackets.url,
      SHOP_IMAGES.propSneakerWhite.url,
      SHOP_IMAGES.propSneakerGray.url,
      SHOP_IMAGES.streetExit.url,
    ];
    deferredUrls.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, [shutterOpened, mode]);

  useEffect(() => {
    if (mode !== "desktop3d") return;
    const track = scrollTrackRef.current;
    if (!track) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    const st = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        progressRef.current = self.progress;
        setProgress(self.progress);
      },
    });

    return () => {
      st.kill();
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [mode]);

  const handleJumpTo = useCallback((ratio: number) => {
    const track = scrollTrackRef.current;
    if (!track) return;
    const maxScroll = track.offsetHeight - window.innerHeight;
    const targetY = Math.max(0, maxScroll * ratio);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 1.2 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  }, []);

  const handleShutterDone = useCallback(() => {
    setShutterOpened(true);
  }, []);

  if (mode === "detecting") {
    return <div className="min-h-screen bg-[var(--color-ink)]" />;
  }

  return (
    <>
      {mode === "desktop3d" ? (
        <div className="relative bg-[var(--color-ink)] text-[var(--color-bone)]">
          {!shutterOpened && <PreloaderShutter onComplete={handleShutterDone} />}

          <ShopThreeCanvas
            progressRef={progressRef}
            shutterOpened={shutterOpened}
          />

          <WalkthroughHud progress={progress} onJumpTo={handleJumpTo} />

          {/* 560vh Scroll Track driving the 3D camera */}
          <div
            ref={scrollTrackRef}
            className="relative z-10 h-[560vh] pointer-events-none"
            aria-hidden="true"
          />

          {/* Grounded Warehouse Footer after Street Exit */}
          <div className="relative z-30 bg-[var(--color-ink)]">
            <Footer />
          </div>
        </div>
      ) : (
        <MobileWalkthrough reducedMotion={mode === "reduced"} />
      )}

      <CartDrawer />
      <SearchModal />
      <QuickViewModal />
    </>
  );
}
