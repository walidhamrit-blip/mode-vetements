import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { IMG } from "../data";
import type { RefObject } from "react";

const STAGE_META = [
  ["01", "Silhouette", "The cut decides the body."],
  ["02", "Texture", "Wool, read at 480gsm."],
  ["03", "Atelier", "Eleven hands, one coat."],
];

export function Hero({ stickyRef, stage }: { stickyRef: RefObject<HTMLDivElement | null>; stage: number }) {
  return (
    <section id="top" data-chapter="0" className="relative h-[250vh] bg-alabaster">
      <div ref={stickyRef} className="grain sticky top-0 h-screen w-full overflow-hidden bg-alabaster">
        {/* ————————————————— STAGE 01 · SILHOUETTE ————————————————— */}
        <div className="hs-layer hA">
          <div className="absolute inset-0 overflow-hidden">
            <img
              src={IMG.heroSilhouette}
              alt="Atelier Véra AW26 silhouette"
              className="hA-img h-full w-full object-cover object-[50%_32%]"
            />
            <div className="hA-veil absolute inset-0 bg-gradient-to-t from-obsidian/82 via-obsidian/32 to-alabaster/40" />
            <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_50%,transparent_25%,rgba(18,17,16,0.5)_100%)]" />
          </div>

          <div className="absolute inset-0 flex flex-col justify-between px-6 pb-8 pt-28 text-alabaster md:px-12 md:pb-10">
            <div className="flex items-start justify-between">
              <p className="meta max-w-[22ch] text-alabaster/72">
                Collection No. IX — Autumn / Winter 2026
              </p>
              <p className="meta hidden text-right text-alabaster/72 md:block">
                Milano · Paris<br />Kyoto
              </p>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <h1 className="hA-title font-display text-[clamp(3.4rem,15.5vw,15rem)] leading-[0.8] text-alabaster">
                <span className="block">ATELIER</span>
                <span className="block pl-[0.06em] italic font-light text-espresso-light">VÉRA</span>
              </h1>
              <p className="meta mt-8 max-w-[34ch] text-alabaster/72">
                Eleven silhouettes cut from virgin merino, raw silk & vegetable-tanned leather
              </p>
            </div>

            <div className="flex items-end justify-between">
              <p className="meta text-alabaster/60">Scroll to enter the atelier</p>
              <span className="meta flex items-center gap-2 text-alabaster/60">
                <ArrowDownRight size={13} strokeWidth={1.4} className="animate-bounce" />
                250vh
              </span>
            </div>
          </div>
        </div>

        {/* ————————————————— STAGE 02 · TEXTURE ————————————————— */}
        <div className="hs-layer hB bg-alabaster">
          <div className="absolute inset-0 flex gap-[3px]">
            {[
              { src: IMG.heroTextureA, cls: "hB-p1", pos: "object-[52%_28%]" },
              { src: IMG.heroTextureC, cls: "hB-p2", pos: "object-[50%_34%]" },
              { src: IMG.heroTextureB, cls: "hB-p3", pos: "object-[46%_30%]" },
            ].map((p) => (
              <div key={p.cls} className={`relative flex-1 overflow-hidden bg-alabaster-deep ${p.cls}`}>
                <img src={p.src} alt="" className={`hB-panel-img h-full w-full object-cover ${p.pos}`} />
              </div>
            ))}
          </div>
          <img
            src={IMG.woolMacro}
            alt=""
            className="hB-tex absolute inset-0 h-full w-full object-cover mix-blend-multiply"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <h2 className="hB-word font-display text-center text-[clamp(2.6rem,12vw,12rem)] leading-[0.84] tracking-[0.02em] text-alabaster mix-blend-difference">
              TEXTURE
            </h2>
          </div>
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-3 px-6 py-8 md:px-12">
            {[
              "100% Virgin Merino",
              "Hand-finished seams",
              "Weight 480gsm",
              "Mill — Biella, IT",
            ].map((t) => (
              <span key={t} className="meta text-alabaster/85">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* ————————————————— STAGE 03 · ATELIER ————————————————— */}
        <div className="hs-layer hC bg-alabaster">
          <div className="absolute inset-0 bg-alabaster" />
          <div className="absolute inset-0 flex items-center gap-6 px-6 pb-6 pt-28 md:gap-10 md:px-14">
            <div className="hC-i1 relative hidden h-[64vh] w-[30vw] shrink-0 overflow-hidden bg-alabaster-deep lg:block">
              <img src={IMG.heroAtelierA} alt="" className="h-full w-full object-cover object-[50%_26%]" />
            </div>

            <div className="hC-rise flex flex-1 flex-col justify-center">
              <div className="hair-t hair-b grid grid-cols-2 gap-x-6 py-4 md:grid-cols-4">
                {[
                  ["Lookbook", "09 — 24"],
                  ["Atelier", "Vicolo Fiori 7"],
                  ["Craft", "Hand-finished"],
                  ["Season", "AW 2026"],
                ].map(([k, v]) => (
                  <div key={k} className="flex flex-col gap-1.5">
                    <span className="meta-sm text-obsidian/45">{k}</span>
                    <span className="meta text-obsidian">{v}</span>
                  </div>
                ))}
              </div>

              <h2 className="font-display mt-10 text-[clamp(2.8rem,8.4vw,8rem)] leading-[0.86] text-obsidian">
                The Atelier
                <br />
                <span className="italic font-light text-espresso">Collection</span>
              </h2>

              <div className="pointer-events-auto mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#collection"
                  className="group flex items-center gap-3 rounded-full bg-obsidian px-7 py-4 text-alabaster transition-colors duration-500 hover:bg-espresso"
                >
                  <span className="meta">Shop the collection</span>
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.4}
                    className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
                <a
                  href="#lookbook"
                  className="meta rounded-full border border-hairline-strong px-7 py-4 text-obsidian transition-colors duration-500 hover:bg-obsidian hover:text-alabaster"
                >
                  View lookbook
                </a>
              </div>
            </div>

            <div className="hidden h-[62vh] w-[20vw] shrink-0 flex-col gap-5 lg:flex">
              <div className="hC-i2 relative h-[62%] overflow-hidden bg-alabaster-deep">
                <img src={IMG.heroAtelierC} alt="" className="h-full w-full object-cover object-[50%_30%]" />
              </div>
              <div className="hC-i3 relative flex-1 overflow-hidden bg-alabaster-deep">
                <img src={IMG.heroAtelierB} alt="" className="h-full w-full object-cover object-[50%_22%]" />
              </div>
            </div>
          </div>
        </div>

        {/* ————————————————— stage counter ————————————————— */}
        <div className="pointer-events-none absolute bottom-7 left-6 z-50 flex items-end gap-4 text-alabaster mix-blend-difference md:left-12">
          <span className="font-display text-[54px] leading-none">{STAGE_META[stage][0]}</span>
          <span className="mb-1.5 flex flex-col gap-1">
            <span className="meta">{STAGE_META[stage][1]}</span>
            <span className="meta-sm opacity-70">{STAGE_META[stage][2]}</span>
          </span>
        </div>

        {/* ————————————————— hairline progress ————————————————— */}
        <div className="absolute inset-x-0 bottom-0 z-50 h-px bg-obsidian/12">
          <div className="hero-progress h-full bg-espresso" />
        </div>
      </div>
    </section>
  );
}
