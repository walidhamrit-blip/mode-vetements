import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { IMG, HOTSPOTS, MARQUEE_WORDS } from "../data";

/* ============================================================
   PARALLAX WRAPPERS
   ============================================================ */
export function Parallax({
  speed,
  className = "",
  children,
}: {
  speed: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div data-plx={speed} className={className}>
      {children}
    </div>
  );
}

export function ParallaxImg({
  src,
  speed,
  alt = "",
  className = "",
  zoom = true,
}: {
  src: string;
  speed: number;
  alt?: string;
  className?: string;
  zoom?: boolean;
}) {
  return (
    <div data-plx={speed} className={`overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        className={`${zoom ? "plx-zoom" : "plx"} h-full w-full object-cover`}
      />
    </div>
  );
}

/* ============================================================
   MARQUEE STRIP
   ============================================================ */
export function Marquee() {
  const row = [...MARQUEE_WORDS, ...MARQUEE_WORDS];
  return (
    <div className="hair-t hair-b overflow-hidden bg-alabaster py-5">
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((w, i) => (
              <span key={`${k}-${i}`} className="flex items-center">
                <span className="meta px-7 text-obsidian/70">{w}</span>
                <span className="h-1 w-1 rounded-full bg-espresso" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   04 — ASYMMETRIC LOOKBOOK (differential parallax)
   ============================================================ */
export function Lookbook() {
  return (
    <section id="lookbook" data-chapter="1" className="relative bg-alabaster px-6 py-24 md:px-14 md:py-36">
      {/* header */}
      <div className="mb-20 flex flex-col gap-8 md:mb-32 md:flex-row md:items-end md:justify-between">
        <Parallax speed={0.04}>
          <div className="reveal">
            <p className="meta mb-6 text-espresso">02 — Texture</p>
            <h2 className="font-display max-w-[16ch] text-[clamp(2.6rem,7.4vw,7rem)] leading-[0.88] text-obsidian">
              Cut with <span className="italic font-light">intention</span>, finished by hand
            </h2>
          </div>
        </Parallax>
        <Parallax speed={0.11}>
          <div className="reveal d2 max-w-[34ch]">
            <p className="text-[15px] leading-relaxed text-obsidian/70">
              The AW26 lookbook is composed as a sequence rather than a grid — each silhouette
              photographed twice: once at rest, once in motion. Wool reads differently under raking
              light; silk reads differently still.
            </p>
            <p className="meta mt-7 text-obsidian/45">Photographed in Vicolo Fiori, Milano</p>
          </div>
        </Parallax>
      </div>

      {/* asymmetric composition */}
      <div className="grid grid-cols-12 gap-x-4 gap-y-16 md:gap-x-8 md:gap-y-28">
        {/* 01 — large portrait */}
        <div className="col-span-12 md:col-span-7">
          <ParallaxImg
            src={IMG.heroTextureA}
            speed={0.055}
            alt="Structured Wool Coat"
            className="reveal reveal-mask aspect-[4/5] w-full bg-alabaster-deep"
          />
          <Parallax speed={0.03}>
            <div className="reveal mt-5 flex items-baseline justify-between gap-6">
              <div>
                <h3 className="font-display text-[26px] leading-tight tracking-[-0.01em]">
                  Structured Wool Coat
                </h3>
                <p className="meta-sm mt-2 text-obsidian/50">Double-faced merino · hand-set shoulder</p>
              </div>
              <span className="meta text-espresso">€1,890</span>
            </div>
          </Parallax>
        </div>

        {/* 02 — offset text block, faster parallax */}
        <div className="col-span-12 flex flex-col justify-end md:col-span-4 md:col-start-9 md:pb-6">
          <Parallax speed={0.14}>
            <div className="reveal d1">
              <span className="meta text-obsidian/40">Look 01 / 09</span>
              <p className="font-display mt-5 text-[clamp(1.6rem,2.4vw,2.1rem)] leading-[1.18] text-obsidian">
                A shoulder that holds its line without structure showing.
              </p>
              <div className="hair-t mt-8 pt-6">
                <dl className="space-y-3">
                  {[
                    ["Fabric", "100% Virgin Merino Wool"],
                    ["Weight", "480gsm"],
                    ["Seams", "Hand-finished"],
                    ["Buttons", "Corozo nut"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-baseline justify-between gap-4">
                      <dt className="meta-sm text-obsidian/45">{k}</dt>
                      <dd className="meta text-obsidian/80">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Parallax>
        </div>

        {/* 03 — small square, fastest parallax */}
        <div className="col-span-7 md:col-span-3">
          <ParallaxImg
            src={IMG.woolMacro}
            speed={0.16}
            alt="Merino weave detail"
            className="reveal reveal-mask aspect-square w-full bg-alabaster-deep"
          />
          <Parallax speed={0.07}>
            <p className="reveal meta-sm mt-4 text-obsidian/50">
              Fig. 1 — Twill 2/2, warp-faced, 480gsm
            </p>
          </Parallax>
        </div>

        {/* 04 — wide image pushed right */}
        <div className="col-span-12 md:col-span-8 md:col-start-5">
          <ParallaxImg
            src={IMG.editorialWide}
            speed={0.07}
            alt="Raw silk shirt in motion"
            className="reveal reveal-mask aspect-[16/10] w-full bg-alabaster-deep"
          />
          <Parallax speed={0.02}>
            <div className="reveal mt-5 flex flex-wrap items-baseline justify-between gap-6">
              <h3 className="font-display text-[26px] leading-tight tracking-[-0.01em]">Raw Silk Shirt</h3>
              <span className="meta text-espresso">€640</span>
            </div>
          </Parallax>
        </div>

        {/* 05 — editorial quote, offset left */}
        <div className="col-span-12 flex flex-col justify-end md:col-span-4 md:col-start-2 md:pb-2">
          <Parallax speed={0.13}>
            <div className="reveal d2">
              <span className="meta text-obsidian/40">Look 04 / 09</span>
              <p className="font-display mt-5 text-[clamp(1.5rem,2.4vw,2.15rem)] leading-[1.18] text-obsidian">
                Silk, undyed. It catches the room before the wearer does.
              </p>
              <p className="meta-sm mt-7 text-obsidian/50">Mulberry dupion · 21 momme · French-seamed</p>
            </div>
          </Parallax>
        </div>

        {/* 06 — atelier rack finale */}
        <div className="col-span-12 md:col-span-7 md:col-start-6">
          <ParallaxImg
            src={IMG.atelierRack}
            speed={0.045}
            alt="Atelier rack, AW26"
            className="reveal reveal-mask aspect-[4/3] w-full bg-alabaster-deep"
          />
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   03 — FABRIC & CRAFT HOTSPOTS
   ============================================================ */
export function FabricSpotlight() {
  const [open, setOpen] = useState<string | null>("hs-1");

  return (
    <section id="atelier" data-chapter="2" className="hair-t bg-alabaster px-6 py-24 md:px-14 md:py-36">
      <div className="grid grid-cols-12 gap-x-6 gap-y-14">
        {/* image + hotspots */}
        <div className="col-span-12 lg:col-span-7">
          <div className="reveal reveal-mask relative overflow-hidden bg-alabaster-deep">
            <img
              src={IMG.hotspotGarment}
              alt="Hero garment — fabric and craft detail"
              className="aspect-[4/5] w-full object-cover object-[50%_28%] md:aspect-[5/6]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/25 via-transparent to-transparent" />

            {HOTSPOTS.map((h) => {
              const isOpen = open === h.id;
              const flipLeft = h.x > 58;
              const flipTop = h.y > 62;
              return (
                <div
                  key={h.id}
                  className="absolute"
                  style={{ left: `${h.x}%`, top: `${h.y}%` }}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : h.id)}
                    aria-label={`Toggle ${h.label} specification`}
                    className="group relative -ml-4 -mt-4 grid h-8 w-8 place-items-center"
                  >
                    <span
                      className={[
                        "spot-ring absolute inset-0 rounded-full border",
                        isOpen
                          ? "scale-100 border-alabaster/90 bg-obsidian/85"
                          : "scale-90 border-alabaster/60 bg-alabaster/25 backdrop-blur-sm group-hover:scale-100 group-hover:border-alabaster",
                      ].join(" ")}
                    />
                    <span className="relative text-alabaster">
                      {isOpen ? <Minus size={12} strokeWidth={1.6} /> : <Plus size={12} strokeWidth={1.6} />}
                    </span>
                  </button>

                  <div
                    className={[
                      "spot-card absolute z-20 w-[236px] border border-alabaster/35 bg-obsidian/92 p-5 text-alabaster backdrop-blur-md md:w-[268px]",
                      flipLeft ? "right-6" : "left-6",
                      flipTop ? "bottom-6" : "top-6",
                      isOpen ? "is-open" : "",
                    ].join(" ")}
                  >
                    <p className="meta text-espresso-light">{h.label}</p>
                    <div className="mt-4 space-y-3">
                      {h.lines.map(([k, v]) => (
                        <div key={k} className="flex flex-col gap-1 border-b border-alabaster/12 pb-2.5 last:border-0 last:pb-0">
                          <span className="meta-sm text-alabaster/50">{k}</span>
                          <span className="text-[12.5px] tracking-[0.02em] text-alabaster/95">{v}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="reveal mt-4 flex flex-wrap items-center justify-between gap-4">
            <p className="meta-sm text-obsidian/45">Tap the markers to read the garment specification</p>
            <div className="flex gap-2">
              {HOTSPOTS.map((h) => (
                <button
                  key={h.id}
                  onClick={() => setOpen(h.id)}
                  className={[
                    "meta rounded-full border px-4 py-2 transition-all duration-500",
                    open === h.id
                      ? "border-obsidian bg-obsidian text-alabaster"
                      : "border-hairline-strong text-obsidian/70 hover:border-obsidian hover:text-obsidian",
                  ].join(" ")}
                >
                  {h.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* copy column */}
        <div className="col-span-12 flex flex-col justify-between lg:col-span-4 lg:col-start-9">
          <Parallax speed={0.1}>
            <div className="reveal">
              <p className="meta mb-6 text-espresso">03 — Atelier</p>
              <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.9rem)] leading-[0.94] text-obsidian">
                Fabric is the <span className="italic font-light">argument</span>
              </h2>
              <p className="mt-7 text-[15px] leading-relaxed text-obsidian/70">
                Every AW26 garment begins as a length of cloth chosen at the mill, not a sketch. The
                wool for this coat is woven on looms in Biella, rested for eleven days, then cut by a
                single pair of hands from shoulder to hem.
              </p>
            </div>
          </Parallax>

          <Parallax speed={0.18}>
            <div className="reveal d2 mt-12 space-y-5">
              {[
                ["01", "Woven in Biella", "Virgin merino, 480gsm twill"],
                ["02", "Rested 11 days", "Fibre relaxation before cut"],
                ["03", "Hand-finished", "Slip-stitched seams, raw hem"],
              ].map(([n, t, d]) => (
                <div key={n} className="hair-t flex gap-5 pb-5">
                  <span className="meta pt-1 text-espresso">{n}</span>
                  <div>
                    <p className="font-display text-[19px] leading-snug">{t}</p>
                    <p className="meta-sm mt-1.5 text-obsidian/50">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </Parallax>

          <ParallaxImg
            src={IMG.fabricRolls}
            speed={0.08}
            alt="Fabric archive"
            className="reveal reveal-mask mt-12 aspect-[16/10] w-full bg-alabaster-deep"
          />
        </div>
      </div>
    </section>
  );
}
