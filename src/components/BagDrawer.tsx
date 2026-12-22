import { X, Minus, Plus, Trash2, ArrowRight, Package } from "lucide-react";
import { EXPRESS_THRESHOLD, useBag } from "../lib/bag";
import { money, useBodyLock } from "../lib/engine";

export function BagDrawer() {
  const { items, count, subtotal, open, setOpen, setQty, remove } = useBag();
  useBodyLock(open);

  const pct = Math.min(1, subtotal / EXPRESS_THRESHOLD);
  const remaining = Math.max(0, EXPRESS_THRESHOLD - subtotal);
  const shipping = subtotal === 0 || remaining === 0 ? 0 : 28;

  return (
    <div
      className={open ? "drawer-open fixed inset-0 z-[100]" : "fixed inset-0 z-[100] pointer-events-none"}
      aria-hidden={!open}
    >
      {/* veil */}
      <div
        onClick={() => setOpen(false)}
        className="drawer-veil absolute inset-0 bg-obsidian/45 backdrop-blur-[3px]"
      />

      {/* panel */}
      <aside className="drawer-panel absolute right-0 top-0 flex h-full w-full max-w-[480px] flex-col border-l border-hairline bg-alabaster">
        {/* header */}
        <div className="hair-b flex items-center justify-between px-7 py-6">
          <div>
            <h2 className="font-display text-[30px] leading-none tracking-[-0.01em]">Shopping Bag</h2>
            <p className="meta-sm mt-2.5 text-obsidian/50">
              {String(count).padStart(2, "0")} item{count === 1 ? "" : "s"} · Autumn / Winter 2026
            </p>
          </div>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close bag"
            className="grid h-10 w-10 place-items-center rounded-full border border-hairline-strong transition-all duration-500 hover:bg-obsidian hover:text-alabaster"
          >
            <X size={16} strokeWidth={1.4} />
          </button>
        </div>

        {/* shipping progress */}
        <div className="hair-b px-7 py-5">
          <div className="flex items-center justify-between gap-4">
            <span className="meta-sm text-espresso">Complimentary express shipping</span>
            <span className="meta-sm text-obsidian/55">
              {remaining === 0 ? "Unlocked" : `${money(remaining)} to go`}
            </span>
          </div>
          <div className="mt-3.5 h-px w-full bg-obsidian/14">
            <div
              className="h-full origin-left bg-espresso transition-transform duration-[900ms]"
              style={{
                transform: `scaleX(${Math.max(pct, 0.008)})`,
                transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)",
              }}
            />
          </div>
          <div className="mt-2.5 flex justify-between">
            <span className="meta-sm text-obsidian/35">{money(0)}</span>
            <span className="meta-sm text-obsidian/35">{money(EXPRESS_THRESHOLD)}</span>
          </div>
        </div>

        {/* items */}
        <div className="flex-1 overflow-y-auto px-7">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-20 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full border border-hairline">
                <Package size={20} strokeWidth={1.1} className="text-obsidian/40" />
              </span>
              <p className="font-display mt-7 text-[26px] leading-none">Your bag is empty</p>
              <p className="meta-sm mt-4 max-w-[26ch] text-obsidian/50">
                Twelve pieces, cut and finished by hand. Nothing more.
              </p>
              <button
                onClick={() => setOpen(false)}
                className="meta mt-9 rounded-full border border-hairline-strong px-7 py-4 transition-all duration-500 hover:bg-obsidian hover:text-alabaster"
              >
                Explore the collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-hairline">
              {items.map((it) => (
                <li key={it.key} className="flex gap-4 py-6">
                  <div className="h-[108px] w-[82px] shrink-0 overflow-hidden bg-alabaster-deep">
                    <img src={it.image} alt={it.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-[19px] leading-tight">{it.name}</h3>
                      <span className="meta shrink-0 text-obsidian">{money(it.price * it.qty)}</span>
                    </div>
                    <p className="meta-sm mt-2 text-obsidian/48">
                      Size {it.size} · {it.fabric}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-4">
                      <div className="flex items-center gap-1 border border-hairline">
                        <button
                          onClick={() => setQty(it.key, it.qty - 1)}
                          aria-label="Decrease quantity"
                          className="grid h-8 w-8 place-items-center transition-colors duration-300 hover:bg-obsidian/6"
                        >
                          <Minus size={11} strokeWidth={1.6} />
                        </button>
                        <span className="meta w-6 text-center">{String(it.qty).padStart(2, "0")}</span>
                        <button
                          onClick={() => setQty(it.key, it.qty + 1)}
                          aria-label="Increase quantity"
                          className="grid h-8 w-8 place-items-center transition-colors duration-300 hover:bg-obsidian/6"
                        >
                          <Plus size={11} strokeWidth={1.6} />
                        </button>
                      </div>
                      <button
                        onClick={() => remove(it.key)}
                        aria-label={`Remove ${it.name}`}
                        className="flex items-center gap-1.5 text-obsidian/40 transition-colors duration-500 hover:text-espresso"
                      >
                        <Trash2 size={12} strokeWidth={1.4} />
                        <span className="meta-sm">Remove</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* footer */}
        <div className="hair-t px-7 pb-8 pt-6">
          <dl className="space-y-3">
            <div className="flex items-baseline justify-between">
              <dt className="meta text-obsidian/55">Subtotal</dt>
              <dd className="meta text-obsidian">{money(subtotal)}</dd>
            </div>
            <div className="flex items-baseline justify-between">
              <dt className="meta text-obsidian/55">Express shipping</dt>
              <dd className="meta text-obsidian">{shipping === 0 ? "Complimentary" : money(shipping)}</dd>
            </div>
            <div className="hair-t flex items-baseline justify-between pt-4">
              <dt className="font-display text-[22px] leading-none">Total</dt>
              <dd className="font-display text-[22px] leading-none text-espresso">
                {money(subtotal + shipping)}
              </dd>
            </div>
          </dl>

          <button
            disabled={items.length === 0}
            className="meta group mt-6 flex w-full items-center justify-between gap-4 bg-obsidian px-7 py-5 text-alabaster transition-all duration-500 hover:bg-espresso disabled:cursor-not-allowed disabled:bg-obsidian/25"
          >
            <span>Proceed to checkout</span>
            <ArrowRight
              size={14}
              strokeWidth={1.5}
              className="transition-transform duration-500 group-hover:translate-x-1"
            />
          </button>
          <p className="meta-sm mt-4 text-center text-obsidian/40">
            Duties included · 30-day returns · Gift wrapping available
          </p>
        </div>
      </aside>
    </div>
  );
}
