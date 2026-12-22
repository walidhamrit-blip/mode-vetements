import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type BagItem = {
  key: string;
  id: string;
  name: string;
  price: number;
  size: string;
  image: string;
  fabric: string;
  qty: number;
};

export const EXPRESS_THRESHOLD = 1200;

type BagCtx = {
  items: BagItem[];
  count: number;
  subtotal: number;
  open: boolean;
  toast: string | null;
  add: (i: Omit<BagItem, "key" | "qty">) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  setOpen: (v: boolean) => void;
};

const Ctx = createContext<BagCtx | null>(null);

export function BagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<number | null>(null);

  const flash = useCallback((msg: string) => {
    setToast(msg);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const add = useCallback(
    (i: Omit<BagItem, "key" | "qty">) => {
      const key = `${i.id}::${i.size}`;
      setItems((prev) => {
        const found = prev.find((p) => p.key === key);
        if (found)
          return prev.map((p) => (p.key === key ? { ...p, qty: Math.min(9, p.qty + 1) } : p));
        return [...prev, { ...i, key, qty: 1 }];
      });
      flash(`${i.name} — ${i.size} added to bag`);
    },
    [flash],
  );

  const setQty = useCallback((key: string, qty: number) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((p) => p.key !== key)
        : prev.map((p) => (p.key === key ? { ...p, qty: Math.min(9, qty) } : p)),
    );
  }, []);

  const remove = useCallback((key: string) => {
    setItems((prev) => prev.filter((p) => p.key !== key));
  }, []);

  const count = useMemo(() => items.reduce((s, i) => s + i.qty, 0), [items]);
  const subtotal = useMemo(() => items.reduce((s, i) => s + i.qty * i.price, 0), [items]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const value: BagCtx = { items, count, subtotal, open, toast, add, setQty, remove, setOpen };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useBag() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useBag must be used inside BagProvider");
  return c;
}
