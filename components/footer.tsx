"use client";

import { ArrowUp, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { localize } from "@/lib/localization";
import { siteConfig } from "@/lib/site";
import { Logo } from "./logo";
import { usePreferences } from "./site-preferences";

export function Footer({ onNavigate, onHome }: { onNavigate: (id: string) => void; onHome: () => void }) {
  const { t, language } = usePreferences();

  return (
    <footer className="footer">
      <div className="page-shell">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo onClick={onHome} />
            <p>{t("footerTagline1")}<br />{t("footerTagline2")}</p>
          </div>
          <div className="footer__column">
            <small>{t("explore")}</small>
            <button onClick={() => onNavigate("collection")}>{t("navCollection")}</button>
            <button onClick={() => onNavigate("savoir-faire")}>{t("navCraft")}</button>
            <button onClick={() => onNavigate("boutique")}>{t("navGallery")}</button>
          </div>
          <div className="footer__column">
            <small>{t("findUs")}</small>
            <span><MapPin size={15} />{localize(siteConfig.city, language)}</span>
            <a href={`mailto:${siteConfig.email}`}><Mail size={15} />{siteConfig.email}</a>
            <span className="footer__appointment">{t("workshopAppointment")} <ArrowUpRight size={14} /></span>
          </div>
          <button className="footer__back" onClick={onHome} aria-label={t("backToTop")}><ArrowUp size={20} /><span>{t("backToTop")}</span></button>
        </div>
        <div className="footer__bottom">
          <span>{t("rights")}</span>
          <span>{t("footerValues")}</span>
        </div>
      </div>
    </footer>
  );
}
