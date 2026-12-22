import { useCallback, useState } from "react";
import { ArrowLeft, ArrowRight, MoveHorizontal } from "lucide-react";
import { PRODUCTS } from "../data";
import { useDragScroll } from "../lib/engine";
import { useBag } from "../lib/bag";
import { Parallax } from "./Lookbook";

const LOOKS = [
  PRODUCTS[0],
  PRODUCTS[8],
  PRODUCTS[2],
  PRODUCTS[6],
  PRODUCTS[3],
  PRODUCTS[11],
  PRODUCTS[4],
];

export function Carousel() {
  const scroller = useDragScroll();
  const [prog, setProg] = useState(0);
  const { add, setOpen } = useBag();

  const onScroll = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProg(max > 0 ? el.scrollLeft / max : 0);
  }, [scroller]);

  const nudge = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.6, 520), behavior: "smooth" });
  };

  return (
    <section id="lookbook-strip" data-chapter="3" className="hair-t bg-alabaster py-20 md:py-28">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-8 px-6 md:px-14">
        <Parallax speed={0.05}>
          <div className="reveal">
            <p className="meta mb-5 text-espresso">04 — Lookbook</p>
            <h2 className="font-display text-[clamp(2.2rem,6vw,5.4rem)] leading-[0.9] text-obsidian">
              Seven looks, <span className="italic font-light">one line</span>
            </h2>
          </div>
        </Parallax>
        <Parallax speed={0.13}>
          <div className="reveal d1 flex items-center gap-4">
            <span className="meta hidden items-center gap-2 text-obsidian/45 md:flex">
              <MoveHorizontal size={14} strokeWidth={1.4} /> Drag to browse
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => nudge(-1)}
                aria-label="Previous look"
                className="grid h-11 w-11 place-items-center rounded-full border border-hairline-strong text-obsidian transition-all duration-500 hover:bg-obsidian hover:text-alabaster"
              >
                <ArrowLeft size={15} strokeWidth={1.4} />
              </button>
              <button
                onClick={() => nudge(1)}
                aria-label="Next look"
                className="grid h-11 w-11 place-items-center rounded-full border border-hairline-strong text-obsidian transition-all duration-500 hover:bg-obsidian hover:text-alabaster"
              >
                <ArrowRight size={15} strokeWidth={1.4} />
              </button>
            </div>
          </div>
        </Parallax>
      </div>

      <div
        ref={scroller}
        onScroll={onScroll}
        className="no-scrollbar flex cursor-grab select-none gap-4 overflow-x-auto px-6 pb-4 md:gap-6 md:px-14"
        style={{ scrollSnapType: "x proximity" }}
      >
        {LOOKS.map((p, i) => (
          <article
            key={p.id + i}
            className="group w-[76vw] shrink-0 sm:w-[46vw] lg:w-[30vw] xl:w-[26vw]"
            style={{ scrollSnapAlign: "start" }}
          >
            <div className="relative overflow-hidden bg-alabaster-deep">
              <div className="relative aspect-[3/4] w-full">
                <img
                  src={p.image}
                  alt={p.name}
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-cover transition-all duration-[900ms] group-hover:scale-[1.05] group-hover:opacity-0"
                  style={{ transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)" }}
                />
                <img
                  src={p.hover}
                  alt={`${p.name} detail`}
                  draggable={false}
                  className="absolute inset-0 h-full w-full scale-105 object-cover opacity-0 transition-all duration-[900ms] group-hover:scale-100 group-hover:opacity-100"
                  style={{ transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)" }}
                />
              </div>
              <span className="font-display pointer-events-none absolute left-5 top-4 text-[42px] leading-none text-alabaster mix-blend-difference">
                0{i + 1}
              </span>
              <button
                onClick={() => {
                  add({
                    id: p.id,
                    name: p.name,
                    price: p.price,
                    size: p.sizes[Math.min(1, p.sizes.length - 1)],
                    image: p.image,
                    fabric: p.fabric,
                  });
                  setOpen(true);
                }}
                className="meta absolute inset-x-3 bottom-3 translate-y-[130%] rounded-full bg-alabaster/95 py-4 text-obsidian backdrop-blur-sm transition-transform duration-[600ms] group-hover:translate-y-0"
                style={{ transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)" }}
              >
                Quick add — {p.sizes[Math.min(1, p.sizes.length - 1)]}
              </button>
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-4">
              <h3 className="font-display text-[21px] leading-tight">{p.name}</h3>
              <span className="meta text-espresso">{p.price.toLocaleString("en-US")} EUR</span>
            </div>
            <p className="meta-sm mt-2 text-obsidian/50">{p.fabric}</p>
          </article>
        ))}
        <div className="w-[6vw] shrink-0" />
      </div>

      <div className="mx-6 mt-8 h-px bg-obsidian/12 md:mx-14">
        <div
          className="h-full origin-left bg-espresso"
          style={{ transform: `scaleX(${Math.max(0.04, prog)})`, transition: "transform .12s linear" }}
        />
      </div>
    </section>
  );
}
