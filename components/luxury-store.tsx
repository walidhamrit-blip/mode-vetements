"use client";

import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { useCallback, useEffect, useMemo, useState } from "react";
import { localize, normalizeOption } from "@/lib/localization";
import { products, type CartItem, type Product } from "@/lib/products";
import { Header, MobileMenu } from "./header";
import { Hero, Marquee } from "./hero";
import { Collection, type CollectionFilter } from "./collection";
import { BoutiqueGallery, CinematicBanner, ContactCta, Craftsmanship, Manifesto, Services } from "./experience-sections";
import { Footer } from "./footer";
import { AppointmentModal, CartDrawer, Lightbox, ProductModal, SearchOverlay, Toast } from "./overlays";
import { usePreferences } from "./site-preferences";
import { useReducedMotion } from "./use-reduced-motion";
import { WhatsAppButton } from "./whatsapp-button";

export function LuxuryStore() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [storageReady, setStorageReady] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [filter, setFilter] = useState<CollectionFilter>("Tous");
  const [toast, setToast] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();
  const { t, language } = usePreferences();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("olfa-leather-cart");
      const savedFavorites = localStorage.getItem("olfa-leather-favorites");
      if (savedCart) {
        const parsed = JSON.parse(savedCart) as CartItem[];
        const restored = parsed.flatMap((item): CartItem[] => {
          const product = products.find((candidate) => candidate.id === item.product?.id);
          if (!product) return [];
          const savedOption = normalizeOption(item.option);
          const option = product.options.includes(savedOption) ? savedOption : product.options[0];
          return [{ product, option, quantity: Math.max(1, Number(item.quantity) || 1) }];
        });
        setCart(restored);
      }
      if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
    } catch {
      // The shop remains usable if browser storage is unavailable.
    }
    setStorageReady(true);
  }, []);

  useEffect(() => {
    if (!storageReady) return;
    try {
      localStorage.setItem("olfa-leather-cart", JSON.stringify(cart));
      localStorage.setItem("olfa-leather-favorites", JSON.stringify(favorites));
    } catch {
      // Ignore storage errors, including private browsing restrictions.
    }
  }, [cart, favorites, storageReady]);

  useEffect(() => {
    let frame: number | null = null;
    let previous: boolean | null = null;
    const update = () => {
      frame = null;
      const next = window.scrollY > 45;
      if (next === previous) return;
      previous = next;
      setScrolled(next);
    };
    const onScroll = () => {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  const anyOverlay = Boolean(selectedProduct || cartOpen || searchOpen || menuOpen || appointmentOpen || lightbox !== null);
  useEffect(() => {
    document.body.style.overflow = anyOverlay ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [anyOverlay]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setSelectedProduct(null);
      setCartOpen(false);
      setSearchOpen(false);
      setMenuOpen(false);
      setAppointmentOpen(false);
      setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const notify = useCallback((message: string) => setToast(message), []);
  const navigate = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }, [reduceMotion]);
  const home = useCallback(() => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }), [reduceMotion]);

  const filteredProducts = useMemo(() => {
    if (filter === "Tous") return products;
    if (filter === "Favoris") return products.filter((product) => favorites.includes(product.id));
    return products.filter((product) => product.category === filter);
  }, [filter, favorites]);

  const toggleFavorite = (id: string) => {
    const exists = favorites.includes(id);
    setFavorites((current) => exists ? current.filter((item) => item !== id) : [...current, id]);
    notify(t(exists ? "favoriteRemoved" : "favoriteAdded"));
  };

  const addToCart = (product: Product, option: string) => {
    setCart((current) => {
      const existing = current.find((item) => item.product.id === product.id && item.option === option);
      if (existing) return current.map((item) => item === existing ? { ...item, quantity: item.quantity + 1 } : item);
      return [...current, { product, option, quantity: 1 }];
    });
    setSelectedProduct(null);
    setCartOpen(true);
    notify(t("itemAdded", { name: localize(product.name, language) }));
  };

  const updateQuantity = (id: string, option: string, delta: number) => {
    setCart((current) => current
      .map((item) => item.product.id === id && item.option === option ? { ...item, quantity: item.quantity + delta } : item)
      .filter((item) => item.quantity > 0));
  };

  const showFavorites = () => {
    setFilter("Favoris");
    window.setTimeout(() => navigate("collection"), 30);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <Header
        scrolled={scrolled}
        cartCount={cartCount}
        favoriteCount={favorites.length}
        menuOpen={menuOpen}
        onMenu={() => setMenuOpen((open) => !open)}
        onCart={() => setCartOpen(true)}
        onSearch={() => setSearchOpen(true)}
        onFavorites={showFavorites}
        onNavigate={navigate}
        onHome={home}
      />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} onNavigate={navigate} onHome={home} />
      <main>
        <Hero product={products[0]} onProduct={() => setSelectedProduct(products[0])} onNavigate={navigate} />
        <Marquee />
        <Manifesto />
        <Collection
          products={filteredProducts}
          filter={filter}
          onFilter={setFilter}
          favorites={favorites}
          onFavorite={toggleFavorite}
          onProduct={setSelectedProduct}
          favoriteCount={favorites.length}
        />
        <CinematicBanner onNavigate={navigate} />
        <Craftsmanship />
        <BoutiqueGallery onOpen={setLightbox} />
        <Services />
        <ContactCta onAppointment={() => setAppointmentOpen(true)} />
      </main>
      <Footer onNavigate={navigate} onHome={home} />
      <WhatsAppButton items={cart} />
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAdd={addToCart}
        favorite={selectedProduct ? favorites.includes(selectedProduct.id) : false}
        onFavorite={() => selectedProduct && toggleFavorite(selectedProduct.id)}
      />
      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onQuantity={updateQuantity}
        onRemove={(id, option) => { setCart((current) => current.filter((item) => !(item.product.id === id && item.option === option))); notify(t("itemRemoved")); }}
        onProduct={setSelectedProduct}
        onExplore={() => {
          setCartOpen(false);
          window.setTimeout(() => navigate("collection"), 80);
        }}
      />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} onProduct={setSelectedProduct} />
      <Lightbox index={lightbox} onClose={() => setLightbox(null)} onChange={setLightbox} />
      <AppointmentModal open={appointmentOpen} onClose={() => setAppointmentOpen(false)} />
      <Toast message={toast} />
    </MotionConfig>
  );
}
