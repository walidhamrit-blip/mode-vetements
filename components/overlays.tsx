"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Heart, Mail, MessageCircle, Minus, Plus, Search, ShoppingBag, Trash2, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { categoryLabels, formatOption, localize } from "@/lib/localization";
import { formatPrice, products, type CartItem, type Product } from "@/lib/products";
import { galleryImages, siteConfig } from "@/lib/site";
import { getWhatsAppHref } from "@/lib/whatsapp";
import { usePreferences } from "./site-preferences";

const overlayMotion = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

export function ProductModal({ product, onClose, onAdd, favorite, onFavorite }: {
  product: Product | null;
  onClose: () => void;
  onAdd: (product: Product, option: string) => void;
  favorite: boolean;
  onFavorite: () => void;
}) {
  const [option, setOption] = useState("");
  const [careOpen, setCareOpen] = useState(false);
  const { t, language } = usePreferences();

  useEffect(() => {
    setOption(product?.options[0] ?? "");
    setCareOpen(false);
  }, [product]);

  const selectedOption = product
    ? product.options.includes(option) ? option : product.options[0]
    : "";
  const name = product ? localize(product.name, language) : "";

  return (
    <AnimatePresence>
      {product && (
        <motion.div className="overlay product-overlay" {...overlayMotion} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
          <motion.div
            className="product-modal"
            role="dialog"
            aria-modal="true"
            aria-label={name}
            initial={{ opacity: 0, y: 45, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <button className="overlay-close product-modal__close" onClick={onClose} aria-label={t("close")}><X size={21} /></button>
            <div className="product-modal__media">
              <Image key={product.image} src={product.image} alt={name} fill sizes="(max-width: 750px) 100vw, 50vw" />
              {product.badge && <span>{localize(product.badge, language)}</span>}
            </div>
            <div className="product-modal__content">
              <p className="eyebrow"><span />{localize(categoryLabels[product.category], language)} · {t("madeMain")}</p>
              <div className="product-modal__title">
                <div><h2>{name}</h2><p>{localize(product.color, language)}</p></div>
                <button
                  className={favorite ? "is-favorite" : ""}
                  onClick={onFavorite}
                  aria-label={favorite ? t("removeFavoritesShort") : t("addFavoritesShort")}
                  aria-pressed={favorite}
                >
                  <Heart size={21} fill={favorite ? "currentColor" : "none"} />
                </button>
              </div>
              <strong className="product-modal__price">{formatPrice(product.price, language)} <small>· {t("indicativePrice")}</small></strong>
              <p className="product-modal__description">{localize(product.description, language)}</p>
              <ul className="product-modal__details">
                {product.details.map((detail) => <li key={localize(detail, language)}><Check size={14} />{localize(detail, language)}</li>)}
              </ul>
              <div className="product-options">
                <div><span>{localize(product.optionLabel, language)}</span><button onClick={() => setCareOpen((open) => !open)} aria-expanded={careOpen} aria-controls="product-care">{t("careDetails")}</button></div>
                <div className="product-options__list">
                  {product.options.map((item) => (
                    <button key={item} className={selectedOption === item ? "active" : ""} onClick={() => setOption(item)} aria-pressed={selectedOption === item}>{formatOption(item, language)}</button>
                  ))}
                </div>
                <AnimatePresence initial={false}>
                  {careOpen && (
                    <motion.div id="product-care" className="product-care" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                      <p>{localize(product.care, language)}</p>
                      <p>{t("optionsDisclaimer")}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <button className="button button--dark product-modal__add" onClick={() => onAdd(product, selectedOption)} disabled={!selectedOption}>
                <ShoppingBag size={17} />{t("addSelection")} <span>{formatPrice(product.price, language)}</span>
              </button>
              <p className="product-modal__note">{t("optionNote")}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function CartDrawer({ open, items, onClose, onQuantity, onRemove, onProduct, onExplore }: {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onQuantity: (id: string, option: string, delta: number) => void;
  onRemove: (id: string, option: string) => void;
  onProduct: (product: Product) => void;
  onExplore: () => void;
}) {
  const { t, language } = usePreferences();
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const whatsappHref = getWhatsAppHref(items, language);

  const sendSelection = () => {
    const lines = items.map((item) => {
      const name = localize(item.product.name, language);
      const optionLabel = localize(item.product.optionLabel, language);
      const option = formatOption(item.option, language);
      const quantity = language === "fr" ? "Qté" : "Qty";
      return `• ${name} — ${optionLabel}: ${option} — ${quantity} ${item.quantity} — ${formatPrice(item.product.price * item.quantity, language)}`;
    }).join("\n");
    const body = language === "fr"
      ? `Bonjour Olfa Création,\n\nJe souhaite confirmer la disponibilité de ma sélection d’articles en cuir :\n\n${lines}\n\nTotal indicatif : ${formatPrice(total, language)}\n\nMerci de me recontacter pour confirmer les options, le délai et le tarif avant finalisation.`
      : `Hello Olfa Création,\n\nI would like to confirm the availability of my leather goods selection:\n\n${lines}\n\nIndicative total: ${formatPrice(total, language)}\n\nPlease contact me to confirm the options, lead time and price before finalisation.`;
    const subject = language === "fr" ? "Ma sélection Olfa Création" : "My Olfa Création selection";
    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="overlay drawer-overlay" {...overlayMotion} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
          <motion.aside
            className="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={t("mySelection")}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="cart-drawer__header"><div><p className="eyebrow"><span />{t("yourChoice")}</p><h2>{t("mySelection")} <small>{count}</small></h2></div><button className="overlay-close" onClick={onClose} aria-label={t("close")}><X /></button></div>
            {items.length === 0 ? (
              <div className="cart-drawer__empty"><ShoppingBag size={38} strokeWidth={1} /><h3>{t("emptyCartTitle")}</h3><p>{t("emptyCartText")}</p><button className="button button--dark" onClick={onExplore}>{t("discoverCollection")} <ArrowUpRight size={17} /></button></div>
            ) : (
              <>
                <div className="cart-drawer__items">
                  {items.map((item) => {
                    const name = localize(item.product.name, language);
                    return (
                      <motion.article layout key={`${item.product.id}-${item.option}`} className="cart-item">
                        <button className="cart-item__image" onClick={() => { onClose(); onProduct(item.product); }}>
                          <Image src={item.product.image} alt={name} fill sizes="110px" />
                        </button>
                        <div className="cart-item__content">
                          <div><small>{localize(item.product.color, language)}</small><h3>{name}</h3><span>{localize(item.product.optionLabel, language)} · {formatOption(item.option, language)}</span></div>
                          <div className="cart-item__bottom">
                            <div className="quantity"><button onClick={() => onQuantity(item.product.id, item.option, -1)} aria-label={t("decrease")}><Minus size={13} /></button><span>{item.quantity}</span><button onClick={() => onQuantity(item.product.id, item.option, 1)} aria-label={t("increase")}><Plus size={13} /></button></div>
                            <strong>{formatPrice(item.product.price * item.quantity, language)}</strong>
                          </div>
                        </div>
                        <button className="cart-item__remove" onClick={() => onRemove(item.product.id, item.option)} aria-label={t("removeItem", { name })}><Trash2 size={15} /></button>
                      </motion.article>
                    );
                  })}
                </div>
                <div className="cart-drawer__footer">
                  <div className="cart-drawer__total"><span>{t("totalIndicative")}<small>{t("deliveryConfirmed")}</small></span><strong>{formatPrice(total, language)}</strong></div>
                  <a className="button button--whatsapp" href={whatsappHref} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} />{t("sendWhatsapp")}<ArrowUpRight size={17} /></a>
                  <button className="button button--gold" onClick={sendSelection}><Mail size={17} />{t("sendSelection")}<ArrowUpRight size={17} /></button>
                  <p>{t("cartMailNote")}</p>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function SearchOverlay({ open, onClose, onProduct }: { open: boolean; onClose: () => void; onProduct: (product: Product) => void }) {
  const [query, setQuery] = useState("");
  const { t, language } = usePreferences();
  useEffect(() => { if (!open) setQuery(""); }, [open]);
  const results = useMemo(() => products.filter((product) => {
    const searchable = [product.name, product.color].map((value) => localize(value, language)).join(" ");
    return `${searchable} ${localize(categoryLabels[product.category], language)}`.toLowerCase().includes(query.toLowerCase());
  }), [query, language]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="search-overlay" {...overlayMotion}>
          <motion.div className="search-overlay__inner page-shell" initial={{ y: 35 }} animate={{ y: 0 }} exit={{ y: 25 }} transition={{ duration: 0.45 }}>
            <div className="search-overlay__top"><span>{t("searchWorkshop")}</span><button className="overlay-close" onClick={onClose} aria-label={t("close")}><X /></button></div>
            <div className="search-overlay__field"><Search size={28} strokeWidth={1} /><input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t("searchPlaceholder")} aria-label={t("yourSearch")} />{query && <button onClick={() => setQuery("")}>{t("clear")}</button>}</div>
            <div className="search-overlay__results">
              <p>{query ? t(results.length > 1 ? "results" : "result", { count: results.length }) : t("suggestions")}</p>
              {results.map((product) => {
                const name = localize(product.name, language);
                return (
                  <button key={product.id} onClick={() => { onClose(); onProduct(product); }}>
                    <span className="search-result__image"><Image src={product.image} alt="" fill sizes="80px" /></span>
                    <span><small>{localize(categoryLabels[product.category], language)}</small><strong>{name}</strong></span>
                    <span>{formatPrice(product.price, language)}</span><ArrowUpRight size={19} />
                  </button>
                );
              })}
              {results.length === 0 && <div className="search-overlay__none">{t("noResults", { query })}<br />{t("searchTry")}</div>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Lightbox({ index, onClose, onChange }: { index: number | null; onClose: () => void; onChange: (index: number) => void }) {
  const { t, language } = usePreferences();
  const image = index === null ? null : galleryImages[index];
  const change = (direction: number) => {
    if (index === null) return;
    onChange((index + direction + galleryImages.length) % galleryImages.length);
  };

  return (
    <AnimatePresence>
      {image && index !== null && (
        <motion.div className="lightbox" {...overlayMotion} role="dialog" aria-modal="true" aria-label={localize(image.title, language)}>
          <div className="lightbox__top"><span>{String(index + 1).padStart(2, "0")} / {String(galleryImages.length).padStart(2, "0")} — {t("workshopOlfa")}</span><button className="overlay-close" onClick={onClose} aria-label={t("close")}><X /></button></div>
          <motion.div key={image.src} className="lightbox__image" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45 }}><Image src={image.src} alt={localize(image.alt, language)} fill sizes="100vw" /></motion.div>
          <div className="lightbox__bottom"><div><small>{localize(image.title, language)}</small><p>{localize(image.subtitle, language)}</p></div><div><button onClick={() => change(-1)} aria-label={t("previousImage")}><ArrowLeft /></button><button onClick={() => change(1)} aria-label={t("nextImage")}><ArrowRight /></button></div></div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function AppointmentModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [sent, setSent] = useState(false);
  const { t, language } = usePreferences();
  useEffect(() => { if (!open) setSent(false); }, [open]);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = language === "fr"
      ? `Bonjour Olfa Création,\n\nJe souhaiterais échanger avec l’atelier au sujet d’une pièce en cuir.\n\nNom : ${data.get("name")}\nTéléphone : ${data.get("phone")}\nDate souhaitée : ${data.get("date")}\nObjet : ${data.get("subject")}\n\n${data.get("message")}`
      : `Hello Olfa Création,\n\nI would like to discuss a leather piece with the workshop.\n\nName: ${data.get("name")}\nPhone: ${data.get("phone")}\nPreferred date: ${data.get("date")}\nSubject: ${data.get("subject")}\n\n${data.get("message")}`;
    setSent(true);
    const subject = language === "fr" ? "Demande de rendez-vous — Olfa Création" : "Appointment request — Olfa Création";
    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const subjects = [t("subjectCollection"), t("subjectCustom"), t("subjectLeather"), t("subjectVisit"), t("subjectCare")];

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="overlay appointment-overlay" {...overlayMotion} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
          <motion.div className="appointment-modal" role="dialog" aria-modal="true" aria-label={t("appointment")} initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 25 }} transition={{ duration: 0.45 }}>
            <button className="overlay-close" onClick={onClose} aria-label={t("close")}><X /></button>
            <p className="eyebrow"><span />{t("appointmentEyebrow")}</p>
            <h2>{t("appointmentTitle1")} <em>{t("appointmentTitle2")}</em></h2>
            <p className="appointment-modal__intro">{t("appointmentIntro")}</p>
            <form onSubmit={submit}>
              <div className="form-row"><label>{t("yourName")}<input name="name" required placeholder={t("namePlaceholder")} /></label><label>{t("yourPhone")}<input name="phone" type="tel" required placeholder="+41 …" /></label></div>
              <div className="form-row"><label>{t("desiredDate")}<input name="date" type="date" required /></label><label>{t("appointmentSubject")}<select name="subject" defaultValue={subjects[0]}>{subjects.map((subject) => <option key={subject}>{subject}</option>)}</select></label></div>
              <label>{t("yourMessage")}<textarea name="message" rows={3} placeholder={t("messagePlaceholder")} /></label>
              <button className="button button--dark" type="submit">{t("prepareRequest")} <ArrowUpRight size={17} /></button>
              {sent && <p className="form-confirmation" role="status"><Check size={15} />{t("formConfirmation")}</p>}
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Toast({ message }: { message: string }) {
  return (
    <AnimatePresence>
      {message && <motion.div className="toast" role="status" initial={{ opacity: 0, y: 20, x: "-50%" }} animate={{ opacity: 1, y: 0, x: "-50%" }} exit={{ opacity: 0, y: 15, x: "-50%" }}><Check size={16} />{message}</motion.div>}
    </AnimatePresence>
  );
}
