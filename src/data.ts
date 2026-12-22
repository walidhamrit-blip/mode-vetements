/* ============================================================
   ATELIER VÉRA — AW26 catalogue data
   All imagery: Unsplash (curated editorial fashion photography)
   ============================================================ */

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

export const IMG = {
  heroSilhouette: u("1496747611176-843222e1e57c", 2000),
  heroTextureA: u("1539109136881-3be0616acf4b", 1400),
  heroTextureB: u("1515886657613-9f3515b0c78f", 1400),
  heroTextureC: u("1529139574466-a303027c1d8b", 1400),
  heroAtelierA: u("1544441893-675973e31985", 1400),
  heroAtelierB: u("1509631179647-0177331693ae", 1200),
  heroAtelierC: u("1434389677669-e08b4cac3105", 1000),
  woolMacro: u("1544022613-e87ca75a784a", 1600),
  fabricRolls: u("1558769132-cb1aea458c5e", 1400),
  atelierRack: u("1523381210434-271e8be1f52b", 1600),
  atelierHands: u("1596609548086-85bbf8ddb6b9", 1200),
  hotspotGarment: u("1487222477894-8943e31ef7b2", 1600),
  editorialWide: u("1483985988355-763728e1935b", 1800),
  editorialPortrait: u("1495385794356-15371f348c31", 1200),
  editorialDetail: u("1520903920243-00d872a2d1c9", 1200),
  editorialMinimal: u("1485968579580-b6d095142e6e", 1200),
  silkMacro: u("1528459801416-a9e53bbf4e17", 1200),
  leatherStill: u("1548036328-c9fa89d128fa", 1200),
  leatherCarry: u("1584917865442-de89df76afd3", 1200),
  leatherBag2: u("1445205170230-053b83016050", 1200),
  leatherBelt: u("1553062407-98eeb64c6a62", 1200),
};

export type Category = "Outerwear" | "Knitwear" | "Leather" | "Tailoring";

export type Product = {
  id: string;
  name: string;
  detail: string;
  price: number;
  category: Category;
  image: string;
  hover: string;
  sizes: string[];
  badge?: string;
  fabric: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "aw26-01",
    name: "Structured Wool Coat",
    detail: "Double-faced merino, hand-set shoulder",
    price: 1890,
    category: "Outerwear",
    image: IMG.heroTextureA,
    hover: IMG.woolMacro,
    sizes: ["XS", "S", "M", "L"],
    badge: "Lookbook 01",
    fabric: "100% Virgin Merino Wool",
  },
  {
    id: "aw26-02",
    name: "Raw Silk Shirt",
    detail: "Undyed dupion, French-seamed",
    price: 640,
    category: "Tailoring",
    image: IMG.heroSilhouette,
    hover: IMG.silkMacro,
    sizes: ["XS", "S", "M", "L"],
    fabric: "Mulberry Silk, 21 momme",
  },
  {
    id: "aw26-03",
    name: "Sculpted Leather Bag",
    detail: "Vegetable-tanned, single-piece body",
    price: 1240,
    category: "Leather",
    image: IMG.leatherStill,
    hover: IMG.leatherCarry,
    sizes: ["ONE"],
    badge: "Atelier Exclusive",
    fabric: "Full-grain Tuscan Calf",
  },
  {
    id: "aw26-04",
    name: "Merino Roll-Neck",
    detail: "Fully-fashioned 12gg knit",
    price: 480,
    category: "Knitwear",
    image: IMG.heroAtelierB,
    hover: IMG.woolMacro,
    sizes: ["XS", "S", "M", "L"],
    fabric: "Extra-fine Merino, 480gsm",
  },
  {
    id: "aw26-05",
    name: "Pleated Wool Trouser",
    detail: "High rise, unlined fall drape",
    price: 720,
    category: "Tailoring",
    image: IMG.heroAtelierA,
    hover: IMG.fabricRolls,
    sizes: ["XS", "S", "M", "L"],
    fabric: "Italian Wool Flannel",
  },
  {
    id: "aw26-06",
    name: "Cashmere Wrap Scarf",
    detail: "Brushed by hand, raw fringe",
    price: 340,
    category: "Knitwear",
    image: IMG.editorialMinimal,
    hover: IMG.woolMacro,
    sizes: ["ONE"],
    fabric: "Grade-A Inner Mongolian Cashmere",
  },
  {
    id: "aw26-07",
    name: "Sculpted Shoulder Blazer",
    detail: "Canvas-front construction, horn buttons",
    price: 1460,
    category: "Tailoring",
    image: IMG.editorialPortrait,
    hover: IMG.atelierRack,
    sizes: ["XS", "S", "M", "L"],
    fabric: "Wool–Silk twill",
  },
  {
    id: "aw26-08",
    name: "Archive Glove",
    detail: "Seamless palm, cashmere lining",
    price: 290,
    category: "Leather",
    image: IMG.leatherBag2,
    hover: IMG.leatherBelt,
    sizes: ["S", "M", "L"],
    fabric: "Nappa Lamb",
  },
  {
    id: "aw26-09",
    name: "Ribbed Knit Column Dress",
    detail: "Bias-cut, weighted hem",
    price: 980,
    category: "Knitwear",
    image: IMG.heroTextureB,
    hover: IMG.editorialDetail,
    sizes: ["XS", "S", "M", "L"],
    badge: "Runway",
    fabric: "Merino–Silk rib",
  },
  {
    id: "aw26-10",
    name: "Document Case",
    detail: "Cold-stamped monogram, brass hardware",
    price: 1120,
    category: "Leather",
    image: IMG.leatherBelt,
    hover: IMG.leatherStill,
    sizes: ["ONE"],
    fabric: "Vegetable-tanned Bovine",
  },
  {
    id: "aw26-11",
    name: "Oversized Mohair Cardigan",
    detail: "Hand-linked intarsia, no buttons",
    price: 860,
    category: "Knitwear",
    image: IMG.editorialDetail,
    hover: IMG.heroAtelierC,
    sizes: ["S", "M", "L"],
    fabric: "Mohair–Wool blend",
  },
  {
    id: "aw26-12",
    name: "Belted Trench, Short",
    detail: "Storm-shielded, waxed cotton",
    price: 1680,
    category: "Outerwear",
    image: IMG.heroTextureC,
    hover: IMG.editorialWide,
    sizes: ["XS", "S", "M", "L"],
    fabric: "Waxed Scottish Cotton",
  },
];

export const FILTERS = ["All", "Outerwear", "Knitwear", "Leather", "Tailoring"] as const;

export const HOTSPOTS = [
  {
    id: "hs-1",
    x: 27,
    y: 22,
    label: "Shoulder",
    lines: [
      ["Construction", "Hand-set, canvassed"],
      ["Material", "100% Virgin Merino Wool"],
      ["Finish", "Hand-finished seams"],
    ],
  },
  {
    id: "hs-2",
    x: 63,
    y: 47,
    label: "Weave",
    lines: [
      ["Weight", "480gsm"],
      ["Weave", "Twill, 2/2 warp-faced"],
      ["Mill", "Biella, Italy"],
    ],
  },
  {
    id: "hs-3",
    x: 40,
    y: 74,
    label: "Hem",
    lines: [
      ["Detail", "Raw-edge, slip-stitched"],
      ["Buttons", "Corozo nut, 4-hole"],
      ["Dye", "Botanical iron oxide"],
    ],
  },
];

export const MARQUEE_WORDS = [
  "Autumn / Winter 2026",
  "Cut in the Atelier",
  "Virgin Merino",
  "Hand-finished",
  "480gsm",
  "Made in Italy",
  "Quiet Luxury",
];

export const CHAPTERS = [
  "01 — Silhouette",
  "02 — Texture",
  "03 — Atelier",
  "04 — Lookbook",
  "05 — Collection",
  "06 — Manifesto",
];
