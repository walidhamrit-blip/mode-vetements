"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import type { CartItem } from "@/lib/products";
import { getWhatsAppHref } from "@/lib/whatsapp";
import { usePreferences } from "./site-preferences";

export function WhatsAppButton({ items }: { items: CartItem[] }) {
  const { t, language } = usePreferences();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const href = getWhatsAppHref(items, language);
  const label = t("whatsappLabel");

  return (
    <motion.a
      className="whatsapp-float"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("whatsappAria", { count })}
      title={label}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.1, duration: 0.5 }}
      whileHover={{ y: -4 }}
    >
      <span className="whatsapp-float__icon"><MessageCircle size={25} strokeWidth={1.8} /></span>
      <span className="whatsapp-float__label">{label}</span>
      {count > 0 && <span className="whatsapp-float__count" aria-hidden="true">{count}</span>}
    </motion.a>
  );
}
