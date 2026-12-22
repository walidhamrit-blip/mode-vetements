"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Heart, Plus } from "lucide-react";
import { categoryLabels, localize } from "@/lib/localization";
import { formatPrice, type Category, type Product } from "@/lib/products";
import { Reveal } from "./reveal";
import { usePreferences } from "./site-preferences";

export type CollectionFilter = "Tous" | Category | "Favoris";

export function Collection({
  products,
  filter,
  onFilter,
  favorites,
  onFavorite,
  onProduct,
  favoriteCount,
}: {
  products: Product[];
  filter: CollectionFilter;
  onFilter: (filter: CollectionFilter) => void;
  favorites: string[];
  onFavorite: (id: string) => void;
  onProduct: (product: Product) => void;
  favoriteCount: number;
}) {
  const { t, language } = usePreferences();
  const filters: CollectionFilter[] = ["Tous", "Bracelets", "Sacs", "Bagues"];
  if (favoriteCount > 0 || filter === "Favoris") filters.push("Favoris");

  return (
    <section className="collection section page-shell" id="collection">
      <div className="collection__heading">
        <div>
          <Reveal><p className="eyebrow"><span />{t("collectionEyebrow")}</p></Reveal>
          <Reveal delay={0.08}><h2>{t("collectionTitle1")}<br /><em>{t("collectionTitle2")}</em></h2></Reveal>
        </div>
        <Reveal delay={0.15} className="collection__heading-note">
          <p>{t("collectionText")}</p>
          <span>{t("creationsCount", { count: products.length.toString().padStart(2, "0") })}</span>
        </Reveal>
      </div>

      <Reveal className="collection__filters" delay={0.1}>
        <div role="group" aria-label={t("collectionEyebrow")}>
          {filters.map((item) => (
            <button
              key={item}
              className={filter === item ? "active" : ""}
              onClick={() => onFilter(item)}
              aria-pressed={filter === item}
            >
              {localize(categoryLabels[item], language)}{item === "Favoris" && <span> {favoriteCount}</span>}
            </button>
          ))}
        </div>
      </Reveal>

      {products.length > 0 ? (
        <motion.div layout className="product-grid">
          <AnimatePresence mode="popLayout">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                favorite={favorites.includes(product.id)}
                onFavorite={() => onFavorite(product.id)}
                onOpen={() => onProduct(product)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <motion.div className="collection__empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Heart size={30} strokeWidth={1} />
          <h3>{t("emptyFavoritesTitle")}</h3>
          <p>{t("emptyFavoritesText")}</p>
          <button className="text-link" onClick={() => onFilter("Tous")}>{t("discoverAll")} <ArrowUpRight size={16} /></button>
        </motion.div>
      )}
    </section>
  );
}

function ProductCard({
  product,
  index,
  favorite,
  onFavorite,
  onOpen,
}: {
  product: Product;
  index: number;
  favorite: boolean;
  onFavorite: () => void;
  onOpen: () => void;
}) {
  const { t, language } = usePreferences();
  const name = localize(product.name, language);

  return (
    <motion.article
      layout
      className="product-card"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay: index * 0.07 }}
    >
      <div className="product-card__media">
        <button className="product-card__image-button" onClick={onOpen} aria-label={t("discoverProduct", { name })}>
          <Image
            src={product.image}
            alt={name}
            fill
            sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw"
            className="product-card__image"
          />
        </button>
        <div className="product-card__shade" />
        {product.badge && <span className="product-card__badge">{localize(product.badge, language)}</span>}
        <button
          className={`product-card__heart ${favorite ? "is-favorite" : ""}`}
          onClick={onFavorite}
          aria-label={favorite ? t("removeFavorite", { name }) : t("addFavorite", { name })}
          aria-pressed={favorite}
        >
          <Heart size={18} fill={favorite ? "currentColor" : "none"} strokeWidth={1.4} />
        </button>
        <button className="product-card__quick" onClick={onOpen}>
          <span>{t("discoverPiece")}</span><Plus size={17} />
        </button>
      </div>
      <button className="product-card__info" onClick={onOpen}>
        <span>
          <small>{localize(categoryLabels[product.category], language)} · {localize(product.color, language)}</small>
          <strong>{name}</strong>
        </span>
        <span className="product-card__price">{formatPrice(product.price, language)}<ArrowUpRight size={15} /></span>
      </button>
    </motion.article>
  );
}
