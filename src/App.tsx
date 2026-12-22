import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { BagProvider, useBag } from "./lib/bag";
import { useRevealObserver, useScrollEngine } from "./lib/engine";
import { ChapterRail, Nav } from "./components/Chrome";
import { Hero } from "./components/Hero";
import { FabricSpotlight, Lookbook, Marquee } from "./components/Lookbook";
import { Carousel } from "./components/Carousel";
import { Collection } from "./components/Collection";
import { Footer, Manifesto } from "./components/Manifesto";
import { BagDrawer } from "./components/BagDrawer";

/* ============================================================
   ADD-TO-BAG TOAST
   ============================================================ */
function Toast() {
  const { toast, setOpen } = useBag();
  if (!toast) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[110] flex justify-center px-4">
      <button
        onClick={() => setOpen(true)}
        className="toast-pop pointer-events-auto flex items-center gap-4 border border-alabaster/25 bg-obsidian px-6 py-4 text-alabaster shadow-[0_20px_60px_-30px_rgba(18,17,16,0.9)]"
      >
        <Check size={14} strokeWidth={1.7} className="text-espresso-light" />
        <span className="meta">{toast}</span>
        <span className="meta-sm text-espresso-light">View bag</span>
      </button>
    </div>
  );
}

/* ============================================================
   ENTRANCE CURTAIN
   ============================================================ */
function Curtain({ ready }: { ready: boolean }) {
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (!ready) return;
    const t = window.setTimeout(() => setGone(true), 1000);
    return () => window.clearTimeout(t);
  }, [ready]);
  if (gone) return null;
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[120] flex items-center justify-center bg-alabaster transition-opacity duration-[900ms]"
      style={{
        opacity: ready ? 0 : 1,
        transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      <span className="font-display text-[clamp(1.6rem,5vw,3.2rem)] tracking-[0.3em] text-obsidian">
        ATELIER&nbsp;VÉRA
      </span>
    </div>
  );
}

/* ============================================================
   PAGE
   ============================================================ */
function Page() {
  const { stickyRef, chapter, stage, ready } = useScrollEngine();
  useRevealObserver();

  return (
    <div className="relative min-h-screen bg-alabaster text-obsidian antialiased">
      <Curtain ready={ready} />
      <Nav />
      <ChapterRail chapter={chapter} />

      <main className="xl:pl-[68px]">
        <Hero stickyRef={stickyRef} stage={stage} />
        <Marquee />
        <Lookbook />
        <FabricSpotlight />
        <Carousel />
        <Collection />
        <Manifesto />
        <Footer />
      </main>

      <BagDrawer />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <BagProvider>
      <Page />
    </BagProvider>
  );
}
