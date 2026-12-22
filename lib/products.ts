import type { Language, LocalizedText } from "./localization";

export type Category = "Bracelets" | "Sacs" | "Bagues";

export type Product = {
  id: string;
  name: LocalizedText;
  category: Category;
  price: number;
  image: string;
  badge?: LocalizedText;
  description: LocalizedText;
  details: LocalizedText[];
  color: LocalizedText;
  optionLabel: LocalizedText;
  options: string[];
  care: LocalizedText;
};

export type CartItem = {
  product: Product;
  option: string;
  quantity: number;
};

const l = (fr: string, en: string): LocalizedText => ({ fr, en });
const braceletOptions = ["15 cm", "17 cm", "19 cm", "sur-mesure"];

export const products: Product[] = [
  {
    id: "sac-cognac",
    name: l("Sac Cognac", "Cognac Bag"),
    category: "Sacs",
    price: 290,
    image: "/images/boutique/article03.webp",
    badge: l("Pièce signature", "Signature piece"),
    description: l(
      "Un sac aux teintes chaudes, dessiné pour laisser toute sa place au cuir et aux finitions. Sa ligne simple accompagne aussi bien les journées que les occasions plus habillées.",
      "A bag in warm tones, designed to let the leather and finishes take centre stage. Its clean line suits everyday moments and dressier occasions.",
    ),
    details: [
      l("Cuir sélectionné pour son toucher et son caractère", "Leather selected for its feel and character"),
      l("Assemblage et finitions contrôlés à la main", "Assembly and finishes checked by hand"),
      l("Coloris et personnalisation à discuter avec l’atelier", "Colour and personalisation to discuss with the workshop"),
    ],
    color: l("Cognac", "Cognac"),
    optionLabel: l("Coloris", "Colour"),
    options: ["cognac", "bordeaux", "noir", "sur-mesure"],
    care: l(
      "Nourrir le cuir avec un baume doux, éviter l’eau stagnante et ranger le sac rempli pour préserver sa forme.",
      "Condition the leather with a gentle balm, avoid standing water and store the bag filled to preserve its shape.",
    ),
  },
  {
    id: "bracelet-heritage",
    name: l("Bracelet Héritage", "Heritage Bracelet"),
    category: "Bracelets",
    price: 75,
    image: "/images/boutique/article01.webp",
    badge: l("Nouveauté", "New arrival"),
    description: l(
      "Un bracelet de caractère qui associe le cuir noir à un fermoir géométrique argenté. Une pièce nette et graphique, pensée pour se porter seule.",
      "A statement bracelet combining black leather with a geometric silver-tone clasp. A clean, graphic piece designed to be worn on its own.",
    ),
    details: [
      l("Cuir noir et fermoir métal", "Black leather and metal clasp"),
      l("Construction rigide au poignet", "Structured cuff construction"),
      l("Longueur à confirmer avec l’atelier", "Length to be confirmed with the workshop"),
    ],
    color: l("Noir & argent", "Black & silver"),
    optionLabel: l("Longueur", "Length"),
    options: braceletOptions,
    care: l(
      "Éviter les chocs sur le fermoir et ranger le bracelet à plat, loin de l’humidité.",
      "Avoid impacts on the clasp and store the bracelet flat, away from humidity.",
    ),
  },
  {
    id: "bracelet-lagune",
    name: l("Bracelet Lagune", "Lagoon Bracelet"),
    category: "Bracelets",
    price: 65,
    image: "/images/boutique/article05.webp",
    badge: l("Couleur atelier", "Workshop colour"),
    description: l(
      "Le turquoise rencontre une fermeture infinity dorée dans ce bracelet lumineux. Ses rangs de cuir et sa couture claire lui donnent une allure à la fois douce et affirmée.",
      "Turquoise meets a gold-tone infinity clasp in this luminous bracelet. Its leather rows and light stitching create a look that is both soft and bold.",
    ),
    details: [
      l("Rangs de cuir turquoise", "Turquoise leather rows"),
      l("Fermoir infinity ton or", "Gold-tone infinity clasp"),
      l("Couture claire réalisée avec soin", "Carefully crafted light stitching"),
    ],
    color: l("Turquoise & or", "Turquoise & gold"),
    optionLabel: l("Longueur", "Length"),
    options: braceletOptions,
    care: l(
      "Éviter le contact prolongé avec l’eau et les parfums, puis essuyer délicatement avec un chiffon sec.",
      "Avoid prolonged contact with water and perfume, then wipe gently with a dry cloth.",
    ),
  },
  {
    id: "bracelet-infini-vert",
    name: l("Bracelet Infini Vert", "Green Infinity Bracelet"),
    category: "Bracelets",
    price: 65,
    image: "/images/boutique/article06.webp",
    description: l(
      "Un vert profond, une couture claire et une fermeture infinity argentée. Ce bracelet associe deux rangs de cuir pour une présence élégante sans surcharge.",
      "Deep green, light stitching and a silver-tone infinity clasp. Two leather rows give this bracelet an elegant presence without overload.",
    ),
    details: [
      l("Double rang de cuir vert", "Double row of green leather"),
      l("Fermoir infinity argenté", "Silver-tone infinity clasp"),
      l("Finitions cousues main", "Hand-stitched finishes"),
    ],
    color: l("Vert forêt & argent", "Forest green & silver"),
    optionLabel: l("Longueur", "Length"),
    options: braceletOptions,
    care: l(
      "Nourrir le cuir deux fois par an avec un produit doux et éviter les sources directes de chaleur.",
      "Condition the leather twice a year with a gentle product and avoid direct heat.",
    ),
  },
  {
    id: "bracelet-infini-cognac",
    name: l("Bracelet Infini Cognac", "Cognac Infinity Bracelet"),
    category: "Bracelets",
    price: 65,
    image: "/images/boutique/article07.webp",
    description: l(
      "Dans une teinte cognac chaleureuse, ce bracelet double rang joue sur le contraste d’une fermeture infinity dorée. Une pièce souple qui se patinera avec le temps.",
      "In a warm cognac tone, this double-row bracelet contrasts beautifully with a gold-tone infinity clasp. A supple piece that will develop a patina over time.",
    ),
    details: [
      l("Cuir cognac double rang", "Double-row cognac leather"),
      l("Fermoir infinity ton or", "Gold-tone infinity clasp"),
      l("Couture ton sur ton", "Tonal stitching"),
    ],
    color: l("Cognac & or", "Cognac & gold"),
    optionLabel: l("Longueur", "Length"),
    options: braceletOptions,
    care: l(
      "Laisser le cuir respirer entre deux ports et le nourrir légèrement lorsqu’il devient sec.",
      "Let the leather breathe between wears and condition it lightly when it becomes dry.",
    ),
  },
  {
    id: "bracelet-infini-noir",
    name: l("Bracelet Infini Noir", "Black Infinity Bracelet"),
    category: "Bracelets",
    price: 65,
    image: "/images/boutique/article08.webp",
    badge: l("Essentiel", "Essential"),
    description: l(
      "La version la plus épurée de la collection : deux rangs de cuir noir, une couture discrète et une fermeture infinity argentée. Facile à porter et à associer.",
      "The cleanest version in the collection: two rows of black leather, discreet stitching and a silver-tone infinity clasp. Easy to wear and combine.",
    ),
    details: [
      l("Double rang de cuir noir", "Double row of black leather"),
      l("Fermoir infinity argenté", "Silver-tone infinity clasp"),
      l("Format à empiler avec d’autres bracelets", "Designed to stack with other bracelets"),
    ],
    color: l("Noir & argent", "Black & silver"),
    optionLabel: l("Longueur", "Length"),
    options: braceletOptions,
    care: l(
      "Éviter l’eau stagnante et ranger à l’abri de la lumière pour préserver la couleur du cuir.",
      "Avoid standing water and store away from light to preserve the leather’s colour.",
    ),
  },
  {
    id: "bracelet-fleur-rouge",
    name: l("Bracelet Fleur Rouge", "Red Flower Bracelet"),
    category: "Bracelets",
    price: 75,
    image: "/images/boutique/article10.webp",
    badge: l("Édition atelier", "Workshop edition"),
    description: l(
      "Une fleur rouge découpée et posée sur un bracelet au liseré sombre. Ce détail floral transforme une pièce simple en un accessoire singulier.",
      "A cut red flower applied to a bracelet with a dark edge. This floral detail turns a simple piece into a distinctive accessory.",
    ),
    details: [
      l("Motif floral rouge", "Red floral motif"),
      l("Base en cuir à liseré sombre", "Leather base with a dark edge"),
      l("Pose et finitions réalisées à la main", "Applied and finished by hand"),
    ],
    color: l("Rouge & noir", "Red & black"),
    optionLabel: l("Longueur", "Length"),
    options: braceletOptions,
    care: l(
      "Protéger le motif floral des frottements et éviter de plier fortement le bracelet.",
      "Protect the floral motif from friction and avoid bending the bracelet sharply.",
    ),
  },
  {
    id: "bague-fleur-grenat",
    name: l("Bague Fleur Grenat", "Garnet Flower Ring"),
    category: "Bagues",
    price: 85,
    image: "/images/boutique/article11.webp",
    badge: l("Pièce délicate", "Delicate piece"),
    description: l(
      "Une fleur grenat et son centre lumineux composent une bague délicate, pensée comme un petit bijou de fin de journée. Chaque détail est ajusté avec attention.",
      "A garnet flower and its luminous centre create a delicate ring, like a small piece of evening jewellery. Every detail is carefully adjusted.",
    ),
    details: [
      l("Motif fleur grenat", "Garnet flower motif"),
      l("Centre brillant", "Brilliant centre"),
      l("Taille à confirmer avant fabrication", "Size to be confirmed before production"),
    ],
    color: l("Grenat & cristal", "Garnet & crystal"),
    optionLabel: l("Taille", "Size"),
    options: ["48", "50", "52", "54", "sur-mesure"],
    care: l(
      "Retirer la bague avant de vous laver les mains et éviter les parfums ainsi que les produits abrasifs.",
      "Remove the ring before washing your hands and avoid perfume and abrasive products.",
    ),
  },
];

export const formatPrice = (price: number, language: Language) =>
  new Intl.NumberFormat(language === "fr" ? "fr-CH" : "en-CH", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
