"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { LanguageSelector, ThemeToggle } from "./controls";
import { Logo } from "./logo";
import { usePreferences } from "./site-preferences";

export function Header({
  scrolled,
  cartCount,
  favoriteCount,
  menuOpen,
  onMenu,
  onCart,
  onSearch,
  onFavorites,
  onNavigate,
  onHome,
}: {
  scrolled: boolean;
  cartCount: number;
  favoriteCount: number;
  menuOpen: boolean;
  onMenu: () => void;
  onCart: () => void;
  onSearch: () => void;
  onFavorites: () => void;
  onNavigate: (id: string) => void;
  onHome: () => void;
}) {
  const { t } = usePreferences();
  const links = [
    [t("navCollection"), "collection"],
    [t("navCraft"), "savoir-faire"],
    [t("navGallery"), "boutique"],
    [t("navContact"), "contact"],
  ];

  return (
    <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
      <div className="announcement">
        <span>{t("tagline")}</span>
        <i />
        <span>{t("announcementCraft")}</span>
        <i />
        <span>{t("location")}</span>
      </div>
      <div className="navbar page-shell">
        <Logo onClick={onHome} />
        <nav className="desktop-nav" aria-label={t("navCollection")}>
          {links.map(([label, id]) => (
            <button key={id} onClick={() => onNavigate(id)}>{label}</button>
          ))}
        </nav>
        <div className="nav-actions">
          <LanguageSelector className="language-selector--header" />
          <ThemeToggle />
          <button className="icon-button nav-search" onClick={onSearch} aria-label={t("search")}>
            <Search size={19} strokeWidth={1.5} />
          </button>
          <button className="icon-button nav-favorites" onClick={onFavorites} aria-label={t("favoritesCount", { count: favoriteCount })}>
            <Heart size={19} strokeWidth={1.5} />
            {favoriteCount > 0 && <span className="action-count">{favoriteCount}</span>}
          </button>
          <button className="icon-button" onClick={onCart} aria-label={t("cartOpen", { count: cartCount })}>
            <ShoppingBag size={19} strokeWidth={1.5} />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span className="action-count" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <button className="icon-button menu-toggle" onClick={onMenu} aria-label={menuOpen ? t("closeMenu") : t("openMenu")}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export function MobileMenu({ open, onClose, onNavigate, onHome }: {
  open: boolean;
  onClose: () => void;
  onNavigate: (id: string) => void;
  onHome: () => void;
}) {
  const { t } = usePreferences();
  const links = [
    ["01", t("navCollection"), "collection"],
    ["02", t("navCraft"), "savoir-faire"],
    ["03", t("navGallery"), "boutique"],
    ["04", t("navContact"), "contact"],
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="mobile-menu"
          initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
          exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="mobile-menu__top page-shell">
            <Logo onClick={() => { onHome(); onClose(); }} />
            <button className="icon-button" onClick={onClose} aria-label={t("close")}><X /></button>
          </div>
          <nav className="mobile-menu__links page-shell" aria-label={t("navCollection")}>
            {links.map(([number, label, id], index) => (
              <motion.button
                key={id}
                onClick={() => { onNavigate(id); onClose(); }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18 + index * 0.07 }}
              >
                <small>{number}</small><span>{label}</span>
              </motion.button>
            ))}
          </nav>
          <div className="mobile-menu__preferences page-shell">
            <LanguageSelector />
            <ThemeToggle showLabel />
          </div>
          <div className="mobile-menu__footer page-shell">
            <span>{t("location")}</span>
            <span>{t("byAppointment")}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
