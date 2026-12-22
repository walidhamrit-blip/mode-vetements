import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Olfa Création — Maroquinerie artisanale",
  description:
    "Maroquinerie artisanale en Suisse. Découvrez des bracelets, sacs et accessoires en cuir façonnés à la main, avec des finitions soignées et personnalisables.",
  keywords: ["Olfa Création", "maroquinerie", "cuir", "bracelet", "sac", "fait main", "Suisse", "Switzerland", "handmade leather"],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#11100e",
};

const preferencesScript = `
(() => {
  try {
    const language = localStorage.getItem('olfa-language') === 'en' ? 'en' : 'fr';
    const theme = localStorage.getItem('olfa-theme') === 'dark' ? 'dark' : 'light';
    document.documentElement.lang = language;
    document.documentElement.dataset.language = language;
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  } catch {
    document.documentElement.dataset.theme = 'light';
  }
})();
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferencesScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
