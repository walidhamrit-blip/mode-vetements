import { useEffect, useMemo, useState } from "react";
import { Check } from "lucide-react";
import { FILTERS, PRODUCTS, type Product } from "../data";
import { useBag } from "../lib/bag";
import { Parallax } from "./Lookbook";

/* ============================================================
   PRODUCT CARD — hover swap · size pills · instant add
   ============================================================ */
function ProductCard({ p, index }: { p: Product; index: number }) {
  const { add, setOpen } = useBag();
  const [size, setSize] = useState(p.sizes[Math.min(1, p.sizes.length - 1)]);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = window.setTimeout(() => setAdded(false), 1700);
    return () => window.clearTimeout(t);
  }, [added]);

  const offset = index % 3 === 1 ? "md:mt-20" : index % 3 === 2 ? "md:mt-8" : "";

  return (
    <article className={`group flex flex-col ${offset}`}>
      <div className="relative overflow-hidden bg-alabaster-deep">
        <div className="relative aspect-[3/4] w-full overflow-hidden">
          <img
            src={p.image}
            alt={p.name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-all duration-[900ms] group-hover:scale-[1.06] group-hover:opacity-0"
            style={{ transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)" }}
          />
          <img
            src={p.hover}
            alt={`${p.name} fabric detail`}
            loading="lazy"
            className="absolute inset-0 h-full w-full scale-[1.08] object-cover opacity-0 transition-all duration-[900ms] group-hover:scale-100 group-hover:opacity-100"
            style={{ transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)" }}
          />
        </div>

        {p.badge && (
          <span className="meta-sm absolute left-4 top-4 border border-alabaster/40 bg-alabaster/20 px-3 py-1.5 text-alabaster backdrop-blur-md">
            {p.badge}
          </span>
        )}

        {/* hover spec line */}
        <span className="meta-sm pointer-events-none absolute right-4 top-4 max-w-[46%] translate-y-3 text-right text-alabaster opacity-0 transition-all duration-500 mix-blend-difference group-hover:translate-y-0 group-hover:opacity-100">
          {p.detail}
        </span>

        {/* size pills */}
        <div className="absolute inset-x-3 bottom-3 flex translate-y-[135%] flex-wrap gap-1.5 p-2 transition-transform duration-[600ms] group-hover:translate-y-0"
          style={{ transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)" }}
        >
          <div className="flex flex-wrap gap-1.5 rounded-full bg-alabaster/94 p-1.5 backdrop-blur-sm">
            {p.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={[
                  "meta rounded-full px-3 py-2 transition-all duration-300",
                  size === s ? "bg-obsidian text-alabaster" : "text-obsidian/60 hover:bg-obsidian/8 hover:text-obsidian",
                ].join(" ")}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* meta row */}
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-display text-[21px] leading-tight tracking-[-0.01em]">{p.name}</h3>
          <p className="meta-sm mt-2 text-obsidian/48">{p.category} · {p.fabric}</p>
        </div>
        <span className="meta shrink-0 text-espresso">{p.price.toLocaleString("en-US")}</span>
      </div>

      <button
        onClick={() => {
          add({ id: p.id, name: p.name, price: p.price, size, image: p.image, fabric: p.fabric });
          setAdded(true);
        }}
        className={[
          "meta mt-5 flex items-center justify-center gap-2 border py-4 transition-all duration-500",
          added
            ? "border-espresso bg-espresso text-alabaster"
            : "border-hairline-strong text-obsidian hover:bg-obsidian hover:text-alabaster",
        ].join(" ")}
      >
        {added ? (
          <>
            <Check size={13} strokeWidth={1.8} /> Added to bag
          </>
        ) : (
          <>Add to bag — {size}</>
        )}
      </button>
      <button
        onClick={() => {
          add({ id: p.id, name: p.name, price: p.price, size, image: p.image, fabric: p.fabric });
          setOpen(true);
        }}
        className="meta-sm mt-3 self-start text-obsidian/45 underline decoration-hairline-strong underline-offset-4 transition-colors duration-500 hover:text-espresso"
      >
        Buy now, view bag
      </button>
    </article>
  );
}

/* ============================================================
   05 — COLLECTION (filterable)
   ============================================================ */
export function Collection() {
  const [filter, setFilter] = useState<string>("All");
  const list = useMemo(
    () => (filter === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section id="collection" data-chapter="4" className="hair-t bg-alabaster px-6 py-24 md:px-14 md:py-32">
      <div className="mb-14 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <Parallax speed={0.05}>
          <div className="reveal">
            <p className="meta mb-5 text-espresso">05 — Collection</p>
            <h2 className="font-display text-[clamp(2.2rem,6vw,5.4rem)] leading-[0.9] text-obsidian">
              Autumn / Winter <span className="italic font-light">2026</span>
            </h2>
          </div>
        </Parallax>

        <Parallax speed={0.12}>
          <div className="reveal d1 flex flex-wrap items-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={[
                  "meta rounded-full border px-5 py-3 transition-all duration-500",
                  filter === f
                    ? "border-obsidian bg-obsidian text-alabaster"
                    : "border-hairline text-obsidian/65 hover:border-hairline-strong hover:text-obsidian",
                ].join(" ")}
              >
                {f}
                <span className="ml-2 text-[8px] opacity-55">
                  {f === "All" ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === f).length}
                </span>
              </button>
            ))}
          </div>
        </Parallax>
      </div>

      <div key={filter} className="grid grid-cols-1 gap-x-4 gap-y-16 sm:grid-cols-2 md:gap-x-6 lg:grid-cols-3">
        {list.map((p, i) => (
          <div key={p.id} className="grid-item-in" style={{ animationDelay: `${Math.min(i, 8) * 55}ms` }}>
            <ProductCard p={p} index={i} />
          </div>
        ))}
      </div>

      <div className="hair-t mt-24 flex flex-wrap items-center justify-between gap-6 pt-8">
        <p className="meta text-obsidian/50">
          Showing {String(list.length).padStart(2, "0")} of {PRODUCTS.length} pieces
        </p>
        <p className="meta text-obsidian/50">Complimentary express shipping above €1,200</p>
      </div>
    </section>
  );
}
