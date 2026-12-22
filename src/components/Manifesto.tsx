import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { IMG } from "../data";
import { Parallax, ParallaxImg } from "./Lookbook";

/* ============================================================
   06 — MANIFESTO
   ============================================================ */
export function Manifesto() {
  return (
    <section id="manifesto" data-chapter="5" className="hair-t bg-obsidian px-6 py-28 text-alabaster md:px-14 md:py-40">
      <div className="grid grid-cols-12 gap-x-6 gap-y-16">
        <div className="col-span-12 lg:col-span-8">
          <Parallax speed={0.05}>
            <div className="reveal">
              <p className="meta mb-10 text-espresso-light">06 — Manifesto</p>
              <h2 className="font-display text-[clamp(2.3rem,6.4vw,6rem)] leading-[0.94] text-alabaster">
                We make fewer things, <span className="italic font-light">better</span>, and expect
                them to outlive the season that made them.
              </h2>
            </div>
          </Parallax>

          <Parallax speed={0.11}>
            <div className="reveal d2 mt-14 grid max-w-[52rem] grid-cols-2 gap-8 md:grid-cols-4">
              {[
                ["12", "Pieces"],
                ["11", "Artisans"],
                ["480", "gsm merino"],
                ["100%", "Traceable"],
              ].map(([n, l]) => (
                <div key={l} className="border-t border-alabaster/18 pt-5">
                  <p className="font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-none text-alabaster">{n}</p>
                  <p className="meta-sm mt-3 text-alabaster/50">{l}</p>
                </div>
              ))}
            </div>
          </Parallax>
        </div>

        <div className="col-span-12 lg:col-span-4">
          <ParallaxImg
            src={IMG.atelierHands}
            speed={0.13}
            alt="Hands finishing a seam"
            className="reveal reveal-mask aspect-[4/5] w-full bg-alabaster/10"
          />
          <Parallax speed={0.2}>
            <p className="reveal d3 meta-sm mt-6 text-alabaster/50">
              Slip-stitching the collar of a Structured Wool Coat — 74 minutes
            </p>
          </Parallax>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   NEWSLETTER + FOOTER
   ============================================================ */
export function Footer() {
  const [sent, setSent] = useState(false);

  return (
    <footer className="hair-t bg-alabaster px-6 pt-24 md:px-14">
      {/* newsletter */}
      <div className="grid grid-cols-12 gap-x-6 gap-y-12 pb-24">
        <div className="col-span-12 lg:col-span-6">
          <p className="meta mb-6 text-espresso">Private correspondence</p>
          <h3 className="font-display max-w-[20ch] text-[clamp(2rem,4.6vw,3.6rem)] leading-[0.98]">
            Be first to see the <span className="italic font-light">Spring</span> fittings
          </h3>
        </div>
        <div className="col-span-12 flex flex-col justify-end lg:col-span-5 lg:col-start-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="hair-b flex items-center gap-4 pb-4"
          >
            <input
              required
              type="email"
              placeholder="Email address"
              className="font-display w-full bg-transparent text-[22px] leading-none text-obsidian outline-none placeholder:text-obsidian/30"
            />
            <button
              type="submit"
              className="meta shrink-0 text-espresso transition-colors duration-500 hover:text-obsidian"
            >
              {sent ? "Received" : "Subscribe"}
              <ArrowUpRight size={13} strokeWidth={1.5} className="ml-2 inline" />
            </button>
          </form>
          <p className="meta-sm mt-4 text-obsidian/40">
            {sent
              ? "Thank you — a fitting invitation is on its way."
              : "Two letters a season. No noise."}
          </p>
        </div>
      </div>

      {/* link columns */}
      <div className="hair-t grid grid-cols-2 gap-x-6 gap-y-12 py-16 md:grid-cols-4">
        {[
          ["Shop", ["New arrivals", "Outerwear", "Knitwear", "Leather", "Archive"]],
          ["Atelier", ["Our story", "Fabric library", "Made to measure", "Repairs"]],
          ["Client care", ["Shipping", "Returns", "Size guide", "Contact"]],
          ["Follow", ["Instagram", "Pinterest", "Journal", "Showroom"]],
        ].map(([title, links]) => (
          <div key={title as string}>
            <p className="meta mb-6 text-obsidian/45">{title as string}</p>
            <ul className="space-y-3.5">
              {(links as string[]).map((l) => (
                <li key={l}>
                  <a href="#collection" className="u-link text-[14px] text-obsidian/80 hover:text-obsidian">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* wordmark */}
      <div className="hair-t overflow-hidden pt-10">
        <h2 className="font-display text-center text-[clamp(2.6rem,13.6vw,13rem)] leading-[0.82] tracking-[0.02em] text-obsidian">
          ATELIER&nbsp;VÉRA
        </h2>
      </div>

      <div className="hair-t flex flex-wrap items-center justify-between gap-4 py-7">
        <p className="meta-sm text-obsidian/45">© 2026 Atelier Véra — Milano · Paris · Kyoto</p>
        <div className="flex flex-wrap gap-6">
          {["Privacy", "Terms", "Cookies", "Accessibility"].map((l) => (
            <a key={l} href="#top" className="meta-sm u-link text-obsidian/45 hover:text-obsidian">
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
