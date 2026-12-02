export type WalkthroughSceneId =
  | "preloader"
  | "entrance"
  | "corridor"
  | "walls"
  | "drop"
  | "exit"
  | "texture";

export interface ShopImageEntry {
  id: string;
  url: string;
  mobileUrl: string;
  alt: string;
  scene: WalkthroughSceneId;
  credit: string;
  sourceUrl: string;
}

export const SHOP_IMAGES: Record<string, ShopImageEntry> = {
  entranceStore: {
    id: "entranceStore",
    url: "/images/walkthrough/entrance-store.webp",
    mobileUrl: "/images/walkthrough/entrance-store-sm.webp",
    alt: "Industrial streetwear and vintage boutique interior with overhead lamps, wooden display table, and steel clothing racks",
    scene: "entrance",
    credit: "Unsplash / Clark Street Mercantile",
    sourceUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8",
  },
  rackLeft: {
    id: "rackLeft",
    url: "/images/walkthrough/rack-left.webp",
    mobileUrl: "/images/walkthrough/rack-left-sm.webp",
    alt: "Curated heavyweight knitwear and vintage jackets hanging on copper rail",
    scene: "corridor",
    credit: "Unsplash / Alyssa Strohmann",
    sourceUrl: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e",
  },
  rackRight: {
    id: "rackRight",
    url: "/images/walkthrough/rack-right.webp",
    mobileUrl: "/images/walkthrough/rack-right-sm.webp",
    alt: "Row of heavyweight cotton tees and boxy tops on white hangers",
    scene: "corridor",
    credit: "Unsplash / Sarah Brown",
    sourceUrl: "https://images.unsplash.com/photo-1580682312385-e94d8de1cf3c",
  },
  wallDenim: {
    id: "wallDenim",
    url: "/images/walkthrough/wall-denim.webp",
    mobileUrl: "/images/walkthrough/wall-denim-sm.webp",
    alt: "Folded vintage selvedge and washed denim jeans stack on dark surface",
    scene: "walls",
    credit: "Unsplash / Matthew Moloney",
    sourceUrl: "https://images.unsplash.com/photo-1542272604-787c3835535d",
  },
  wallSneakers: {
    id: "wallSneakers",
    url: "/images/walkthrough/wall-sneakers.webp",
    mobileUrl: "/images/walkthrough/wall-sneakers-sm.webp",
    alt: "Archive high-top basketball sneakers staged on concrete court surface",
    scene: "walls",
    credit: "Unsplash / Ryan Plomp",
    sourceUrl: "https://images.unsplash.com/photo-1552346154-21d32810aba3",
  },
  wallJackets: {
    id: "wallJackets",
    url: "/images/walkthrough/wall-jackets.webp",
    mobileUrl: "/images/walkthrough/wall-jackets-sm.webp",
    alt: "Black structured leather moto jacket hanging on matte wire hanger",
    scene: "walls",
    credit: "Unsplash / Lea Occhialini",
    sourceUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5",
  },
  streetExit: {
    id: "streetExit",
    url: "/images/walkthrough/street-exit.webp",
    mobileUrl: "/images/walkthrough/street-exit-sm.webp",
    alt: "Downtown street at dusk with wet asphalt reflections and city lights outside shop exit",
    scene: "exit",
    credit: "Unsplash / Sawyer Bengtson",
    sourceUrl: "https://images.unsplash.com/photo-1519501025264-65ba15a82390",
  },
  concreteWall: {
    id: "concreteWall",
    url: "/images/walkthrough/tex-concrete.webp",
    mobileUrl: "/images/walkthrough/tex-concrete.webp",
    alt: "Seamless raw grey concrete architectural wall texture",
    scene: "texture",
    credit: "Wikimedia Commons / Public Domain Concrete Texture",
    sourceUrl: "https://commons.wikimedia.org",
  },
  brickWall: {
    id: "brickWall",
    url: "/images/walkthrough/tex-brick.webp",
    mobileUrl: "/images/walkthrough/tex-brick.webp",
    alt: "Weathered dark warehouse brick masonry texture",
    scene: "texture",
    credit: "Wikimedia Commons / Poly Haven (Amal Kumar, CC0)",
    sourceUrl: "https://commons.wikimedia.org",
  },
  propSneakerWhite: {
    id: "propSneakerWhite",
    url: "/images/walkthrough/prop-sneaker-white.webp",
    mobileUrl: "/images/walkthrough/prop-sneaker-white.webp",
    alt: "Clean white leather high-top court sneakers with gum sole",
    scene: "drop",
    credit: "Shopify mock.shop Seed Media",
    sourceUrl: "https://mock.shop",
  },
  propSneakerGray: {
    id: "propSneakerGray",
    url: "/images/walkthrough/prop-sneaker-gray.webp",
    mobileUrl: "/images/walkthrough/prop-sneaker-gray.webp",
    alt: "Monochrome slate grey technical runners",
    scene: "drop",
    credit: "Shopify mock.shop Seed Media",
    sourceUrl: "https://mock.shop",
  },
};

export const PRELOAD_CRITICAL_IMAGES: string[] = [
  SHOP_IMAGES.entranceStore.url,
  SHOP_IMAGES.concreteWall.url,
  SHOP_IMAGES.brickWall.url,
];
