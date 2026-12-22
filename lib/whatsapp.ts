import { formatOption, localize, type Language } from "./localization";
import { formatPrice, type CartItem } from "./products";
import { siteConfig } from "./site";

export function createWhatsAppMessage(items: CartItem[], language: Language) {
  if (items.length === 0) {
    return language === "fr"
      ? "Bonjour Olfa Création, je souhaite découvrir vos créations en cuir et obtenir conseil."
      : "Hello Olfa Création, I would like to discover your leather creations and get some advice.";
  }

  const lines = items.map((item) => {
    const name = localize(item.product.name, language);
    const optionLabel = localize(item.product.optionLabel, language);
    const option = formatOption(item.option, language);
    const quantity = language === "fr" ? "Qté" : "Qty";
    const price = formatPrice(item.product.price * item.quantity, language);
    return `• ${name} — ${optionLabel}: ${option} — ${quantity} ${item.quantity} — ${price}`;
  }).join("\n");

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return language === "fr"
    ? `Bonjour Olfa Création,\n\nJe souhaite commander ma sélection d’articles en cuir :\n\n${lines}\n\nTotal indicatif : ${formatPrice(total, language)}\n\nMerci de me confirmer les options, le délai, le tarif et la livraison.`
    : `Hello Olfa Création,\n\nI would like to order my selection of leather goods:\n\n${lines}\n\nIndicative total: ${formatPrice(total, language)}\n\nPlease confirm the options, lead time, price and delivery.`;
}

export function getWhatsAppHref(items: CartItem[], language: Language) {
  const phone = siteConfig.whatsapp.replace(/\D/g, "");
  const message = createWhatsAppMessage(items, language);
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
