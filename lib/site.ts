import type { LocalizedText } from "./localization";

const l = (fr: string, en: string): LocalizedText => ({ fr, en });

export const siteConfig = {
  name: "Olfa Création",
  tagline: l("Maroquinerie artisanale", "Handmade leather goods"),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contact@olfa-creation.com",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "+41767589519",
  city: l("Suisse", "Switzerland"),
};

export const galleryImages = [
  {
    src: "/images/boutique/article02.webp",
    alt: l("Assortiment de bracelets en cuir aux couleurs de l’atelier Olfa", "Assortment of leather bracelets in the Olfa workshop’s colours"),
    title: l("Les couleurs", "The colours"),
    subtitle: l("Une palette pensée dans l’atelier", "A palette designed in the workshop"),
  },
  {
    src: "/images/boutique/article09.webp",
    alt: l("Détail du cuir cognac et des coutures d’un sac Olfa", "Close-up of cognac leather and stitching on an Olfa bag"),
    title: l("La matière", "The material"),
    subtitle: l("Le cuir, les bords et chaque point", "The leather, edges and every stitch"),
  },
  {
    src: "/images/boutique/atelier04.webp",
    alt: l("Outils de maroquinerie rangés dans l’atelier Olfa", "Leatherworking tools stored in the Olfa workshop"),
    title: l("Les outils", "The tools"),
    subtitle: l("Des gestes précis, patients et transmis", "Precise, patient gestures passed down"),
  },
];
