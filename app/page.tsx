"use client";

import { Suspense, useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import BlogPreview from "@/components/sections/BlogPreview";
import Contact from "@/components/sections/Contact";
import SiteNav from "@/components/shared/SiteNav";
import Footer from "@/components/shared/Footer";
import CommandPalette from "@/components/shared/CommandPalette";
import BootScreen from "@/components/boot/BootScreen";

const DevDesktop = dynamic(() => import("@/components/dev/DevDesktop"), {
  ssr: false,
  loading: () => (
    <div className="flex h-screen w-full items-center justify-center bg-[var(--warm-bg)] font-mono text-xs tracking-widest text-[var(--warm-text-muted)]">
      booting desktop…
    </div>
  ),
});

const MOBILE_BREAKPOINT = 768;
const MOBILE_QUERY = `(max-width: ${MOBILE_BREAKPOINT - 1}px)`;

const noopSubscribe = () => () => {};
const getStoredView = () => sessionStorage.getItem("viewMode");
const getBootShown = () => sessionStorage.getItem("bootShown");
const getServerNull = () => null;
const subscribeMobile = (onChange: () => void) => {
  const mq = window.matchMedia(MOBILE_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
const getIsMobile = () => window.matchMedia(MOBILE_QUERY).matches;
const getServerFalse = () => false;

function HomeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [bootDismissed, setBootDismissed] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const isMobile = useSyncExternalStore(subscribeMobile, getIsMobile, getServerFalse);
  const storedView = useSyncExternalStore(noopSubscribe, getStoredView, getServerNull);
  const bootShown = useSyncExternalStore(noopSubscribe, getBootShown, getServerNull);
  const viewParam = searchParams.get("view");
  const viewMode: "normal" | "dev" =
    viewParam === "dev" || viewParam === "normal"
      ? viewParam
      : storedView === "dev"
        ? "dev"
        : "normal";
  const showBoot = !isMobile && !bootDismissed && !viewParam && !bootShown;

  const setViewMode = useCallback(
    (mode: "normal" | "dev") => {
      sessionStorage.setItem("viewMode", mode);
      sessionStorage.setItem("bootShown", "1");
      const params = new URLSearchParams(searchParams.toString());
      params.set("view", mode);
      router.replace(`/?${params.toString()}`, { scroll: false });
      setPaletteOpen(false);
    },
    [router, searchParams]
  );

  const handleBootSelect = useCallback(
    (mode: "normal" | "dev") => {
      setBootDismissed(true);
      setViewMode(mode);
    },
    [setViewMode]
  );

  const effectiveViewMode = isMobile ? "normal" : viewMode;

  useEffect(() => {
    if (showBoot) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (effectiveViewMode === "normal") {
          setPaletteOpen((open) => !open);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [effectiveViewMode, showBoot]);

  if (showBoot) {
    return <BootScreen onSelect={handleBootSelect} />;
  }

  return (
    <>
      {effectiveViewMode === "dev" ? (
        <main id="main-content">
          <DevDesktop setViewMode={setViewMode} />
        </main>
      ) : (
        <>
          <SiteNav
            onOpenPalette={() => setPaletteOpen(true)}
            onSetViewMode={setViewMode}
          />
          <main id="main-content" className="relative">
            <Hero />
            <div className="shell divide-y divide-[var(--color-border)]">
              <About />
              <Experience />
              <Education />
              <Skills />
              <Projects />
              <BlogPreview />
              <Contact />
            </div>
          </main>
          <Footer />
          <CommandPalette
            key={paletteOpen ? "open" : "closed"}
            open={paletteOpen}
            onClose={() => setPaletteOpen(false)}
            onSetViewMode={setViewMode}
          />
        </>
      )}
    </>
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen w-full items-center justify-center bg-[var(--warm-bg)] font-mono text-xs tracking-widest text-[var(--warm-text-muted)]">
          loading…
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
