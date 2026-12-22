import { useEffect, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { useBag } from "../lib/bag";
import { CHAPTERS } from "../data";

/* ============================================================
   GLASSMORPHIC TOP NAVBAR
   ============================================================ */
export function Nav() {
  const { count, setOpen } = useBag();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [bump, setBump] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (count === 0) return;
    setBump(true);
    const t = window.setTimeout(() => setBump(false), 520);
    return () => window.clearTimeout(t);
  }, [count]);

  const links = [
    { label: "Lookbook", href: "#lookbook" },
    { label: "Collection", href: "#collection" },
    { label: "Atelier", href: "#atelier" },
    { label: "Manifesto", href: "#manifesto" },
  ];

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[70] flex justify-center px-3 pt-3 md:px-6 md:pt-5">
        <nav
          className={[
            "pointer-events-auto flex w-full max-w-[1600px] items-center justify-between rounded-full border border-hairline bg-alabaster/62 backdrop-blur-xl transition-all duration-500",
            scrolled ? "py-2.5 pl-6 pr-2.5 md:py-3" : "py-3.5 pl-7 pr-3.5 md:py-4",
            "shadow-[0_10px_40px_-24px_rgba(18,17,16,0.45)]",
          ].join(" ")}
        >
          {/* left: links */}
          <div className="hidden items-center gap-8 lg:flex">
            {links.slice(0, 2).map((l) => (
              <a key={l.label} href={l.href} className="meta u-link text-obsidian/72 hover:text-obsidian">
                {l.label}
              </a>
            ))}
          </div>
          <button
            onClick={() => setMenu(true)}
            aria-label="Open menu"
            className="meta flex items-center gap-2 text-obsidian/72 hover:text-obsidian lg:hidden"
          >
            <Menu size={15} strokeWidth={1.4} />
            <span className="hidden sm:inline">Menu</span>
          </button>

          {/* centre: wordmark */}
          <a
            href="#top"
            className="group absolute left-1/2 -translate-x-1/2 text-center"
            aria-label="Atelier Véra home"
          >
            <span className="font-display block text-[19px] leading-none tracking-[0.24em] text-obsidian transition-colors duration-500 md:text-[23px]">
              ATELIER&nbsp;VÉRA
            </span>
            <span className="meta-sm mt-1 hidden text-espresso md:block">Autumn / Winter 2026</span>
          </a>

          {/* right: actions */}
          <div className="flex items-center gap-6">
            <a href="#atelier" className="meta u-link hidden text-obsidian/72 hover:text-obsidian lg:inline">
              Atelier
            </a>
            <button aria-label="Search" className="hidden text-obsidian/70 transition-colors duration-500 hover:text-espresso sm:block">
              <Search size={15} strokeWidth={1.3} />
            </button>
            <button
              onClick={() => setOpen(true)}
              className="group flex items-center gap-2.5 rounded-full border border-hairline-strong bg-obsidian px-4 py-2.5 text-alabaster transition-all duration-500 hover:bg-espresso"
            >
              <span className="meta">Bag</span>
              <span
                className={[
                  "grid h-[19px] min-w-[19px] place-items-center rounded-full bg-alabaster px-1 text-[9px] font-medium tracking-[0.06em] text-obsidian transition-transform duration-500",
                  bump ? "scale-[1.28]" : "scale-100",
                ].join(" ")}
              >
                {String(count).padStart(2, "0")}
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* mobile sheet */}
      <div
        className={[
          "fixed inset-0 z-[90] flex flex-col bg-alabaster transition-all duration-700 lg:hidden",
          menu ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
        style={{ transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)" }}
      >
        <div className="flex items-center justify-between px-6 py-7">
          <span className="font-display text-[20px] tracking-[0.24em]">ATELIER VÉRA</span>
          <button onClick={() => setMenu(false)} aria-label="Close menu">
            <X size={22} strokeWidth={1.2} />
          </button>
        </div>
        <div className="hair-t flex flex-1 flex-col justify-center gap-2 px-6">
          {links.map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenu(false)}
              className="font-display flex items-baseline gap-4 border-b border-hairline py-5 text-[13vw] leading-none tracking-[-0.02em] sm:text-[64px]"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <span className="meta-sm text-espresso">0{i + 1}</span>
              {l.label}
            </a>
          ))}
        </div>
        <div className="hair-t px-6 py-7">
          <p className="meta text-obsidian/55">Atelier Véra — Milano · Paris · Kyoto</p>
        </div>
      </div>
    </>
  );
}

/* ============================================================
   FIXED LEFT-EDGE CHAPTER INDICATOR
   ============================================================ */
export function ChapterRail({ chapter }: { chapter: number }) {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setPct(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <aside className="fixed left-0 top-0 z-[65] hidden h-screen w-[68px] flex-col items-center justify-between border-r border-hairline bg-alabaster/30 py-8 backdrop-blur-[1px] xl:flex">
      <div className="flex flex-col items-center gap-5">
        <span className="meta-sm text-espresso">AW26</span>
        <span className="h-px w-6 bg-obsidian/25" />
        <span className="vertical-rl meta text-obsidian/80">{CHAPTERS[chapter]}</span>
      </div>

      <div className="flex flex-col items-center gap-3">
        {CHAPTERS.map((c, i) => (
          <span
            key={c}
            className={[
              "block w-px transition-all duration-700",
              i === chapter ? "h-7 bg-obsidian" : "h-3 bg-obsidian/22",
            ].join(" ")}
            style={{ transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)" }}
          />
        ))}
      </div>

      <div className="flex flex-col items-center gap-4">
        <div className="relative h-24 w-px bg-obsidian/15">
          <span
            className="absolute left-0 top-0 w-px bg-espresso"
            style={{ height: `${pct * 100}%`, transition: "height .18s linear" }}
          />
        </div>
        <span className="meta-sm text-obsidian/55">{String(Math.round(pct * 100)).padStart(2, "0")}</span>
      </div>
    </aside>
  );
}
