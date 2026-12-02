import { CategoryCard, Product } from "@/types/store";

export const CATEGORIES: CategoryCard[] = [
  {
    slug: "hoodies",
    name: "Hoodies",
    description: "460gsm heavyweight organic fleece",
    image: "/images/mockshop/col_3.jpg",
  },
  {
    slug: "knitwear",
    name: "Knitwear",
    description: "Fine-gauge merino & cotton knits",
    image: "/images/downloads/cat_knitwear.jpg",
  },
  {
    slug: "t-shirts",
    name: "T-Shirts",
    description: "Boxy architectural jersey tees",
    image: "/images/downloads/cat_tshirts_3.jpg",
  },
  {
    slug: "outerwear",
    name: "Jackets",
    description: "Moto leather, overshirts & bombers",
    image: "/images/walkthrough/wall-jackets.webp",
  },
  {
    slug: "accessories",
    name: "Sneakers & Gear",
    description: "Archive court kicks, caps & totes",
    image: "/images/walkthrough/wall-sneakers.webp",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "kvn-essential-hoodie",
    slug: "essential-hoodie",
    name: "Essential Hoodie",
    price: 59.0,
    category: "hoodies",
    categoryLabel: "Hoodies",
    description:
      "Cut from 460gsm brushed organic cotton fleece with a double-lined hood, dropped shoulders, and clean ribbed cuffs for structured everyday drape.",
    fabricDetails: "100% Organic Combed Cotton · 460gsm brushed fleece",
    fitNotes: "Relaxed boxy fit · Take your normal size",
    image: "/images/downloads/hoodie_3.jpg",
    colors: [
      {
        name: "Charcoal",
        hex: "#232323",
        image: "/images/downloads/hoodie_3.jpg",
      },
      {
        name: "Espresso",
        hex: "#524739",
        image: "/images/mockshop/ms_hoodie_0.jpg",
      },
      {
        name: "Stone Grey",
        hex: "#C2BFB9",
        image: "/images/mockshop/col_3.jpg",
      },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    isNewArrival: true,
    badge: "DROP 01",
    stockCount: 7,
  },
  {
    id: "kvn-relaxed-sweatshirt",
    slug: "relaxed-sweatshirt",
    name: "Relaxed Sweatshirt",
    price: 49.0,
    category: "knitwear",
    categoryLabel: "Knitwear",
    description:
      "An elevated everyday pullover crafted in loopback French terry with subtle tonal paneling, crisp stand collar zip detail, and effortless volume.",
    fabricDetails: "100% Loopback Cotton Terry · 390gsm pre-shrunk",
    fitNotes: "Relaxed silhouette · Slightly cropped waist",
    image: "/images/mockshop/ms_halfzip_0.jpg",
    colors: [
      {
        name: "Cream / Pine",
        hex: "#ECE6DA",
        image: "/images/mockshop/ms_halfzip_0.jpg",
      },
      {
        name: "Deep Pine",
        hex: "#264B38",
        image: "/images/mockshop/ms_womens_crewneck_0.jpg",
      },
      {
        name: "Forest",
        hex: "#315E47",
        image: "/images/mockshop/ms_mens_crewneck_0.jpg",
      },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    isNewArrival: true,
    stockCount: 11,
  },
  {
    id: "kvn-utility-overshirt",
    slug: "utility-overshirt",
    name: "Utility Overshirt",
    price: 69.0,
    category: "outerwear",
    categoryLabel: "Jackets",
    description:
      "Structured transitional outerwear engineered with matte hardware, tailored collar lines, and deep welt pockets for effortless layering.",
    fabricDetails: "Heavyweight Twill & Matte Finish Shell · Lined interior",
    fitNotes: "Tailored boxy cut · Designed to layer over hoodies",
    image: "/images/downloads/black_jacket_2.jpg",
    colors: [
      {
        name: "Pitch Black",
        hex: "#191919",
        image: "/images/downloads/black_jacket_2.jpg",
      },
      {
        name: "Warm Clay",
        hex: "#A86C52",
        image: "/images/downloads/coat_beige.jpg",
      },
      {
        name: "Mist Grey",
        hex: "#D5D4D0",
        image: "/images/mockshop/col_0.jpg",
      },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    isNewArrival: true,
    badge: "ARCHIVE",
    stockCount: 4,
  },
  {
    id: "kvn-merino-crewneck",
    slug: "merino-crewneck-knit",
    name: "Merino Crewneck Knit",
    price: 55.0,
    category: "knitwear",
    categoryLabel: "Knitwear",
    description:
      "Clean V-insert collar crewneck finished in ultra-soft brushed cotton-wool blend. Engineered to hold its shape wear after wear.",
    fabricDetails: "70% Combed Cotton, 30% Extrafine Merino Wool",
    fitNotes: "Modern regular fit · True to size",
    image: "/images/mockshop/ms_mens_crewneck_0.jpg",
    colors: [
      {
        name: "Cypress",
        hex: "#2B5640",
        image: "/images/mockshop/ms_mens_crewneck_0.jpg",
      },
      {
        name: "Oatmeal",
        hex: "#DCD3C4",
        image: "/images/downloads/cat_knitwear.jpg",
      },
      {
        name: "Dark Olive",
        hex: "#214030",
        image: "/images/mockshop/ms_womens_crewneck_0.jpg",
      },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    isNewArrival: true,
    stockCount: 9,
  },
  {
    id: "kvn-heavyweight-tee",
    slug: "heavyweight-boxy-tee",
    name: "Heavyweight Boxy Tee",
    price: 38.0,
    category: "t-shirts",
    categoryLabel: "T-Shirts",
    description:
      "Architectural 280gsm dry-hand cotton jersey tee featuring a thick 1-inch collar rib and relaxed sleeve drop.",
    fabricDetails: "100% Organic Supima Jersey · 280gsm",
    fitNotes: "Boxy architectural fit",
    image: "/images/downloads/tee_studio.jpg",
    colors: [
      {
        name: "Chalk White",
        hex: "#F4F3EF",
        image: "/images/downloads/tee_studio.jpg",
      },
      {
        name: "Optic White",
        hex: "#FFFFFF",
        image: "/images/downloads/tshirt_white.jpg",
      },
      {
        name: "Pine",
        hex: "#254C39",
        image: "/images/mockshop/ms_mens_tee_0.jpg",
      },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    stockCount: 14,
  },
  {
    id: "kvn-archive-court-high",
    slug: "archive-court-high",
    name: "Archive Court High",
    price: 128.0,
    category: "accessories",
    categoryLabel: "Sneakers",
    description:
      "Full-grain tumbled white leather court sneaker built on a vintage gum cupsole with perforated side panels.",
    fabricDetails: "Full-Grain Cowhide Upper · Natural Gum Rubber Sole",
    fitNotes: "True to US sizing",
    image: "/images/walkthrough/prop-sneaker-white.webp",
    colors: [
      {
        name: "Chalk / Gum",
        hex: "#F2F0EC",
        image: "/images/walkthrough/prop-sneaker-white.webp",
      },
      {
        name: "Concrete Runner",
        hex: "#9B9B97",
        image: "/images/walkthrough/prop-sneaker-gray.webp",
      },
    ],
    sizes: ["8", "9", "10", "11", "12"],
    badge: "LIMITED",
    stockCount: 3,
  },
  {
    id: "kvn-selvedge-denim",
    slug: "vintage-selvedge-denim",
    name: "Vintage 519 Denim",
    price: 89.0,
    category: "outerwear",
    categoryLabel: "Denim",
    description:
      "Hand-picked 14oz rigid selvedge denim sourced from deadstock lots, naturally faded with contrast copper stitching.",
    fabricDetails: "100% 14oz Japanese Selvedge Cotton Denim",
    fitNotes: "Straight vintage leg · Mid-rise",
    image: "/images/walkthrough/wall-denim.webp",
    colors: [
      {
        name: "Washed Indigo",
        hex: "#455E7B",
        image: "/images/walkthrough/wall-denim.webp",
      },
      {
        name: "Coal Black",
        hex: "#191919",
        image: "/images/walkthrough/wall-denim.webp",
      },
    ],
    sizes: ["28", "30", "32", "34", "36"],
    badge: "1 OF 5",
    stockCount: 5,
  },
  {
    id: "kvn-structured-cap",
    slug: "structured-twill-cap",
    name: "Structured Twill Cap",
    price: 32.0,
    category: "accessories",
    categoryLabel: "Accessories",
    description:
      "6-panel pigment-washed cotton twill dad cap with tonal embroidery and adjustable brushed metal strap closure.",
    fabricDetails: "100% Enzyme-Washed Cotton Twill",
    fitNotes: "One size · Adjustable rear strap",
    image: "/images/downloads/cap_clean.jpg",
    colors: [
      {
        name: "Washed Charcoal",
        hex: "#383A3D",
        image: "/images/downloads/cap_clean.jpg",
      },
      {
        name: "Obsidian",
        hex: "#181818",
        image: "/images/downloads/cap_clean.jpg",
      },
    ],
    sizes: ["OS"],
    stockCount: 16,
  },
  {
    id: "kvn-studio-bomber",
    slug: "studio-bomber-jacket",
    name: "Studio Bomber Jacket",
    price: 98.0,
    compareAtPrice: 120.0,
    category: "outerwear",
    categoryLabel: "Jackets",
    description:
      "Minimalist water-repellent nylon flight jacket featuring a utility sleeve pocket, ribbed trim, and smooth matte-silver zip.",
    fabricDetails: "Recycled Technical Nylon · Breathable cotton lining",
    fitNotes: "Regular cropped bomber fit",
    image: "/images/downloads/coat_beige.jpg",
    colors: [
      {
        name: "Terracotta",
        hex: "#A86E56",
        image: "/images/downloads/coat_beige.jpg",
      },
      {
        name: "Pitch Black",
        hex: "#191919",
        image: "/images/downloads/black_jacket_2.jpg",
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    badge: "RARE",
    stockCount: 3,
  },
  {
    id: "kvn-canvas-tote",
    slug: "minimalist-canvas-tote",
    name: "Minimalist Canvas Tote",
    price: 42.0,
    category: "accessories",
    categoryLabel: "Accessories",
    description:
      "Heavy 16oz architectural carryall with reinforced tonal webbing handles and interior laptop slip pocket.",
    fabricDetails: "16oz Heavyweight Organic Cotton Canvas",
    fitNotes: "17in x 15in x 5in · Fits 16-inch laptop",
    image: "/images/downloads/tote.jpg",
    colors: [
      {
        name: "Kraft Tan",
        hex: "#AE8A62",
        image: "/images/downloads/tote.jpg",
      },
      {
        name: "Onyx",
        hex: "#1C1C1C",
        image: "/images/mockshop/col_5.jpg",
      },
    ],
    sizes: ["OS"],
    stockCount: 12,
  },
  {
    id: "kvn-quilted-vest",
    slug: "quilted-utility-vest",
    name: "Quilted Utility Vest",
    price: 84.0,
    category: "outerwear",
    categoryLabel: "Jackets",
    description:
      "Featherlight diamond-quilted layering gilet with matte snap placket and deep angled hand pockets.",
    fabricDetails: "Recycled Matte Ripstop · Thermal eco-fill",
    fitNotes: "Layer-ready relaxed cut",
    image: "/images/mockshop/ms_light_puffer_0.jpg",
    colors: [
      {
        name: "Sage Moss",
        hex: "#597B62",
        image: "/images/mockshop/ms_light_puffer_0.jpg",
      },
      {
        name: "Pine",
        hex: "#274D39",
        image: "/images/mockshop/ms_puffer_jacket_0.jpg",
      },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    stockCount: 6,
  },
  {
    id: "kvn-fleece-hoodie-zip",
    slug: "studio-zip-hoodie",
    name: "Studio Zip Hoodie",
    price: 64.0,
    category: "hoodies",
    categoryLabel: "Hoodies",
    description:
      "Full-zip structured fleece hoodie featuring clean tonal hardware, deep kangaroo pockets, and heavyweight double-rib hem.",
    fabricDetails: "100% Organic Cotton Fleece · 450gsm",
    fitNotes: "Relaxed everyday fit",
    image: "/images/mockshop/col_2.jpg",
    colors: [
      {
        name: "Pure Chalk",
        hex: "#F4F4F2",
        image: "/images/mockshop/col_2.jpg",
      },
      {
        name: "Stone Grey",
        hex: "#B8B6B0",
        image: "/images/mockshop/col_3.jpg",
      },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    stockCount: 8,
  },
];

export const NEW_ARRIVALS = PRODUCTS.filter((p) => p.isNewArrival);
export const FEATURED_DROP_PRODUCTS = [
  PRODUCTS[0],
  PRODUCTS[2],
  PRODUCTS[5],
  PRODUCTS[6],
];
