"use client";

import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Expand, Gem, MessageCircle, Minus, Plus, Ruler } from "lucide-react";
import { useRef, useState } from "react";
import { localize } from "@/lib/localization";
import { galleryImages } from "@/lib/site";
import { Reveal, SectionIntro } from "./reveal";
import { usePreferences } from "./site-preferences";
import { useReducedMotion } from "./use-reduced-motion";

export function Manifesto() {
  const { t } = usePreferences();

  return (
    <section className="manifesto section page-shell" id="maison">
      <div className="manifesto__number">01 <span>/</span> {t("manifestoNumber")}</div>
      <div className="manifesto__grid">
        <Reveal>
          <h2>{t("manifestoTitle1")}<br /><em>{t("manifestoTitle2")}</em></h2>
        </Reveal>
        <Reveal delay={0.12} className="manifesto__copy">
          <p>{t("manifestoText1")}</p>
          <p>{t("manifestoText2")}</p>
          <span className="signature">Olfa <i>—</i> {t("founder")}</span>
        </Reveal>
      </div>
      <Reveal className="manifesto__line" y={0}>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </Reveal>
    </section>
  );
}

export function CinematicBanner({ onNavigate }: { onNavigate: (id: string) => void }) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { t } = usePreferences();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", reduceMotion ? "-12%" : "12%"]);

  return (
    <section className="cinematic-banner" ref={ref}>
      <motion.div className="cinematic-banner__media" style={{ y }}>
        <Image src="/images/boutique/article16.webp" alt={t("bannerAlt")} fill sizes="100vw" />
      </motion.div>
      <div className="cinematic-banner__overlay" />
      <div className="cinematic-banner__content page-shell">
        <Reveal><p className="eyebrow eyebrow--light"><span />{t("experience")}</p></Reveal>
        <Reveal delay={0.1}><h2>{t("bannerTitle1")}<br /><em>{t("bannerTitle2")}</em></h2></Reveal>
        <Reveal delay={0.2}>
          <button className="button button--outline-light" onClick={() => onNavigate("boutique")}>
            {t("discoverGallery")} <ArrowUpRight size={18} />
          </button>
        </Reveal>
      </div>
      <span className="cinematic-banner__side">{t("bannerSide")}</span>
    </section>
  );
}

export function Craftsmanship() {
  const [active, setActive] = useState(0);
  const { t } = usePreferences();
  const expertise = [
    { title: t("listenTitle"), text: t("listenText") },
    { title: t("materialTitle"), text: t("materialText") },
    { title: t("handTitle"), text: t("handText") },
  ];

  return (
    <section className="craftsmanship section" id="savoir-faire">
      <div className="page-shell craftsmanship__grid">
        <Reveal className="craftsmanship__visual" y={60}>
          <div className="craftsmanship__image">
            <Image src="/images/boutique/atelier02.webp" alt={t("craftImageAlt")} fill sizes="(max-width: 800px) 100vw, 50vw" />
          </div>
          <div className="craftsmanship__caption"><span>{t("craftCaption")}</span><span>{t("craftCaptionValues")}</span></div>
        </Reveal>
        <div className="craftsmanship__content">
          <SectionIntro
            light
            eyebrow={t("craftEyebrow")}
            title={<>{t("craftTitle1")}<br /><em>{t("craftTitle2")}</em></>}
            text={t("craftText")}
          />
          <div className="expertise-list">
            {expertise.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <div className={`expertise-item ${active === index ? "active" : ""}`}>
                  <button onClick={() => setActive(active === index ? -1 : index)} aria-expanded={active === index}>
                    <small>0{index + 1}</small>
                    <strong>{item.title}</strong>
                    {active === index ? <Minus size={18} /> : <Plus size={18} />}
                  </button>
                  <AnimatePresence initial={false}>
                    {active === index && (
                      <motion.div
                        className="expertise-item__answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4 }}
                      >
                        <p>{item.text}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function BoutiqueGallery({ onOpen }: { onOpen: (index: number) => void }) {
  const { t, language } = usePreferences();

  return (
    <section className="boutique section page-shell" id="boutique">
      <div className="boutique__heading">
        <SectionIntro
          eyebrow={t("galleryEyebrow")}
          title={<>{t("galleryTitle1")}<br /><em>{t("galleryTitle2")}</em></>}
          text={t("galleryText")}
        />
        <Reveal delay={0.15} className="boutique__heading-aside">
          <span>{t("location")}</span>
          <p>{t("workshopVisit1")}<br />{t("workshopVisit2")}</p>
        </Reveal>
      </div>
      <div className="gallery-grid">
        {galleryImages.map((image, index) => {
          const title = localize(image.title, language);
          return (
            <Reveal key={image.src} className={`gallery-item gallery-item--${index + 1}`} delay={index * 0.1} y={55}>
              <button onClick={() => onOpen(index)} aria-label={t("enlargeImage", { title })}>
                <Image src={image.src} alt={localize(image.alt, language)} fill sizes="(max-width: 800px) 100vw, 60vw" />
                <span className="gallery-item__overlay" />
                <span className="gallery-item__expand"><Expand size={19} /></span>
                <span className="gallery-item__caption"><small>{String(index + 1).padStart(2, "0")}</small><strong>{title}</strong><span>{localize(image.subtitle, language)}</span></span>
              </button>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export function Services() {
  const { t } = usePreferences();
  const services = [
    { icon: MessageCircle, number: "01", title: t("service1Title"), text: t("service1Text") },
    { icon: Ruler, number: "02", title: t("service2Title"), text: t("service2Text") },
    { icon: Gem, number: "03", title: t("service3Title"), text: t("service3Text") },
  ];

  return (
    <section className="services page-shell">
      {services.map((service, index) => (
        <Reveal key={service.title} delay={index * 0.1} className="service-item">
          <service.icon size={25} strokeWidth={1.2} />
          <span><small>{service.number}</small><strong>{service.title}</strong><p>{service.text}</p></span>
        </Reveal>
      ))}
    </section>
  );
}

export function ContactCta({ onAppointment }: { onAppointment: () => void }) {
  const { t } = usePreferences();

  return (
    <section className="contact-cta" id="contact">
      <div className="contact-cta__ornament" aria-hidden="true">O</div>
      <div className="page-shell contact-cta__inner">
        <Reveal><p className="eyebrow eyebrow--light"><span />{t("contactEyebrow")}</p></Reveal>
        <Reveal delay={0.08}><h2>{t("contactTitle1")}<br /><em>{t("contactTitle2")}</em> {t("contactTitle3")}</h2></Reveal>
        <Reveal delay={0.16}>
          <p>{t("contactText")}</p>
          <button className="button button--gold" onClick={onAppointment}>{t("appointment")} <ArrowUpRight size={18} /></button>
        </Reveal>
      </div>
    </section>
  );
}
