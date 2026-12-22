import { useEffect, useRef, useState } from "react";

/* ============================================================
   Scroll reveal — one shared IntersectionObserver, auto-adopts
   any .reveal node added later to the DOM.
   ============================================================ */
let io: IntersectionObserver | null = null;

function getIO(): IntersectionObserver {
  if (!io) {
    io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io!.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
    );
  }
  return io;
}

function scan(root: ParentNode) {
  const o = getIO();
  root.querySelectorAll<HTMLElement>(".reveal:not(.is-in)").forEach((el) => o.observe(el));
}

/** Mount once near the app root. Watches the whole document. */
export function useRevealObserver() {
  useEffect(() => {
    scan(document);
    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return;
          if (n.classList.contains("reveal")) getIO().observe(n);
          scan(n);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io?.disconnect();
      io = null;
    };
  }, []);
}

/* ============================================================
   Single rAF scroll engine:
   • writes --p on the sticky hero (0 → 1 across its 250vh parent)
   • writes --py on every [data-plx] wrapper for parallax
   • resolves the active [data-chapter] section
   ============================================================ */
export function useScrollEngine() {
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const [chapter, setChapter] = useState(0);
  const [stage, setStage] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    let raf = 0;
    let last = -1;
    let lastStage = -1;
    let plxEls: HTMLElement[] = [];
    let chapterEls: HTMLElement[] = [];

    const collect = () => {
      plxEls = Array.from(document.querySelectorAll<HTMLElement>("[data-plx]"));
      chapterEls = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]"));
    };
    collect();
    const onResize = () => collect();
    window.addEventListener("resize", onResize);

    const tick = () => {
      const vh = window.innerHeight;

      /* — hero progress — */
      let p = 0;
      const sticky = stickyRef.current;
      if (sticky) {
        const parent = sticky.parentElement;
        if (parent) {
          const r = parent.getBoundingClientRect();
          const total = Math.max(1, r.height - vh);
          p = Math.min(1, Math.max(0, -r.top / total));
          sticky.style.setProperty("--p", p.toFixed(4));
        }
      }

      /* — parallax — */
      for (const el of plxEls) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        const speed = parseFloat(el.dataset.plx || "0.08");
        const off = r.top + r.height / 2 - vh / 2;
        el.style.setProperty("--py", (-off * speed).toFixed(2));
      }

      /* — hero stage (01 silhouette / 02 texture / 03 atelier) — */
      const s = p < 0.34 ? 0 : p < 0.72 ? 1 : 2;
      if (s !== lastStage) {
        lastStage = s;
        setStage(s);
      }

      /* — active chapter — */
      const probe = vh * 0.42;
      let idx = 0;
      for (let i = 0; i < chapterEls.length; i++) {
        const r = chapterEls[i].getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) {
          idx = i;
          break;
        }
      }
      if (idx !== last) {
        last = idx;
        setChapter(idx);
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return { stickyRef, chapter, stage, ready };
}

/* ============================================================
   Body scroll lock
   ============================================================ */
export function useBodyLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [locked]);
}

/* ============================================================
   Cursor-follow value (0 → 1) for drag interactions
   ============================================================ */
export function useDragScroll() {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let down = false;
    let startX = 0;
    let startScroll = 0;
    let moved = 0;

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      down = true;
      moved = 0;
      startX = e.clientX;
      startScroll = el.scrollLeft;
      el.style.cursor = "grabbing";
      el.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      moved = Math.abs(dx);
      el.scrollLeft = startScroll - dx * 1.15;
    };
    const onUp = (e: PointerEvent) => {
      if (!down) return;
      down = false;
      el.style.cursor = "";
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {
        /* noop */
      }
    };
    const onClickCapture = (e: MouseEvent) => {
      if (moved > 6) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("click", onClickCapture, true);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("click", onClickCapture, true);
    };
  }, []);
  return ref;
}

export const money = (n: number) =>
  "€" + n.toLocaleString("en-US", { minimumFractionDigits: 0 });
