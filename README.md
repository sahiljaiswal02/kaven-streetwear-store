# KAVEN — Curated Vintage & Streetwear 3D Storefront

**Tagline:** `CURATED VINTAGE. RAW STREET.`

## Architecture & Design Tokens
- **Tokens & Fonts**: Defined centrally in `src/app/globals.css` (`--color-ink: #0A0A0A`, `--color-bone: #EDE8DC`, `--color-concrete: #8A8A85`, `--color-accent: #D4FF00`, type scale variables, motion timings, `.grade-shop-photo`, `.film-grain-overlay`) and loaded via `next/font/google` in `src/app/layout.tsx` (`Anton`, `Space_Grotesk`, `Inter`, `JetBrains_Mono`).
- **3D Walkthrough (`/`)**:
  - `src/components/walkthrough/PreloaderShutter.tsx` — Scene 0 counter + metal shutter reveal (preloads Scenes 0–1 only; includes `SKIP SHUTTER [ESC]`).
  - `src/components/walkthrough/ShopThreeCanvas.tsx` — Three.js warehouse corridor (`DPR <= 1.5`, fog, concrete/brick textures, neon flicker, hanging product planes, category walls, featured drop plinth, street exit portal, explicit geometry/material/texture disposal).
  - `src/components/walkthrough/WalkthroughHud.tsx` — Persistent mini-nav, clickable progress rail, real `PRODUCTS` cards, wall category CTAs, live drop timer, and checkout exit card.
  - `src/components/walkthrough/MobileWalkthrough.tsx` — 2.5D fallback for `< 768px` and static layout for `prefers-reduced-motion: reduce`.
- **Inner Pages**: `/shop`, `/collection`, `/product/[slug]`, `/checkout`, `/order-confirmation/[id]`, `/account`, `/journal`, `/about`, and `/404` (`not-found.tsx`), all synced to the centralized tokens with branded shutter transitions (`PageTransition.tsx`) and desktop custom cursor (`CustomCursor.tsx`).

## Adding New Walkthrough Scenes or Images
1. **Optimize & place images** in `public/images/walkthrough/` as `.webp` (desktop `<= 1200px` and mobile `*-sm.webp` `<= 720px`).
2. **Register in `src/lib/shopImages.ts`**: Add an entry with `url`, `mobileUrl`, `alt`, `scene`, `credit`, and `sourceUrl`.
   - If the asset is required before the shutter opens (Scenes 0–1), add its URL to `PRELOAD_CRITICAL_IMAGES`. Otherwise, add it to the deferred preload list in `WalkthroughExperience.tsx`.
3. **Mount in 3D (`ShopThreeCanvas.tsx`)**: Place new framed planes or meshes along the negative `Z` camera rail (`+12.2` entrance to `-56` street exit) and update the `camera.position.z` travel distance if extending corridor length.
4. **Add HUD Section (`WalkthroughHud.tsx`)**: Add a scene marker to `SCENES` (`label`, `at` normalized `0..1`), compute `sceneOpacity(progress, start, end)`, and mirror the section in `MobileWalkthrough.tsx`.

## Known Limitations
- **Client-Only Store & Checkout**: Cart, wishlist, and placed orders persist in browser `localStorage` (`src/context/StoreContext.tsx`) with simulated order confirmation (`KVN-XXXXXX`) and no server database or live payment gateway.
- **Mobile 3D Fallback**: Devices narrower than `768px` or with `prefers-reduced-motion: reduce` bypass Three.js and render the 2.5D/static layout to maintain 60fps scrolling and low memory usage.
- **Drop Countdown Timer**: Uses a client-side session countdown interval (`14h 28m`) rather than a server-synced drop timestamp.
