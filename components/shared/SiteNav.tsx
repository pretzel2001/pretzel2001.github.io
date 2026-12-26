"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import {
  Command,
  Download,
  Menu,
  Moon,
  Search,
  Sun,
  Terminal,
  X,
} from "lucide-react";
import { navItems, profile } from "@/components/constants/data";

export default function SiteNav({
  onOpenPalette,
  onSetViewMode,
}: {
  onOpenPalette: () => void;
  onSetViewMode: (mode: "normal" | "dev") => void;
}) {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.1, 0.3] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const isDark = theme === "dark";
  const isMac =
    mounted &&
    typeof navigator !== "undefined" &&
    /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[70] transition-all duration-300 ${
        scrolled || menuOpen
          ? "border-b border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-bg)_82%,transparent)] shadow-[0_8px_30px_-18px_rgba(0,0,0,0.45)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="shell flex h-16 items-center justify-between gap-4"
      >
        <a
          href="#top"
          className="group flex items-center gap-2.5"
          aria-label={`${profile.name} — back to top`}
        >
          <Image
            src="/preetafavicon.svg"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 dark:invert"
          />
          <span className="hidden text-sm font-bold tracking-tight text-[var(--color-text-primary)] sm:block">
            Anannya Preeta
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                aria-current={active === item.id ? "true" : undefined}
                className={`relative rounded-lg px-3 py-2 text-[13px] font-medium transition-colors duration-200 ${
                  active === item.id
                    ? "text-[var(--color-text-primary)]"
                    : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 -bottom-0.5 h-[2px] origin-left rounded-full bg-[var(--hero-accent)] transition-transform duration-300 ${
                    active === item.id ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:border-[var(--hero-accent)] hover:text-[var(--color-text-primary)] md:inline-flex"
            aria-label="Open command palette (Ctrl or Command + K)"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">Jump to…</span>
            <kbd className="rounded border border-[var(--color-border)] px-1 font-mono text-[10px]">
              {isMac ? <Command className="inline h-2.5 w-2.5" /> : "Ctrl+"}K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => onSetViewMode("dev")}
            className="hidden items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1.5 text-xs font-semibold text-[var(--color-text-secondary)] transition-all hover:-translate-y-0.5 hover:border-[var(--hero-accent)] hover:text-[var(--hero-accent-strong)] md:inline-flex"
            aria-label="Switch to Dev Mode desktop"
          >
            <Terminal className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Dev Mode</span>
          </button>

          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] transition-all hover:scale-105 hover:text-[var(--color-text-primary)]"
            aria-label={mounted && isDark ? "Switch to light theme" : "Switch to dark theme"}
          >
            {mounted ? (
              isDark ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )
            ) : (
              <span className="h-4 w-4" />
            )}
          </button>

          <a
            href={profile.resumeUrl}
            download={profile.resumeFileName}
            className="hidden items-center gap-1.5 rounded-lg bg-[var(--hero-accent)] px-3 py-2 text-xs font-bold text-[var(--hero-on-accent)] shadow-[2px_2px_0_0_var(--hero-chip-shadow)] transition-all hover:-translate-y-0.5 hover:brightness-95 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-primary)] lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {menuOpen ? (
        <div
          id="mobile-nav"
          className="border-t border-[var(--color-border)] bg-[var(--color-bg)]/95 px-6 py-4 backdrop-blur-xl lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={closeMenu}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-surface)] hover:text-[var(--color-text-primary)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap gap-2 border-t border-[var(--color-border)] pt-3">
            <a
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--hero-accent)] px-3 py-2.5 text-xs font-bold text-[var(--hero-on-accent)]"
            >
              <Download className="h-3.5 w-3.5" /> Download Resume
            </a>
            <button
              type="button"
              onClick={() => {
                closeMenu();
                onSetViewMode("dev");
              }}
              className="hidden items-center justify-center gap-1.5 rounded-lg border border-[var(--color-border)] px-3 py-2.5 text-xs font-semibold text-[var(--color-text-secondary)] md:inline-flex"
            >
              <Terminal className="h-3.5 w-3.5" /> Dev Mode
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
