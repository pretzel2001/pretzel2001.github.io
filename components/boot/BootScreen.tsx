"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const BOOT_CONFIG = {
  label: "preeta.os",
  name: "Anannya Preeta",
  tagline: "Full-stack engineer · Dhaka",
  skipLabel: "Skip",
  skipHint: "Enter",
  initialDelayMs: 200,
  charDelayMs: 10,
  newlineDelayMs: 90,
  lines: [
    { id: "booting", text: "preeta.os booting...", tone: "muted" },
    { id: "coffee", text: "> brewing coffee ............ [ ok ]", tone: "default" },
    { id: "save", text: "> loading save file: Anannya Preeta", tone: "default" },
    { id: "role", text: "> role: full-stack engineer (.NET, React, SQL Server)", tone: "default" },
    { id: "player", text: "> player one connected", tone: "default" },
    { id: "ready", text: "ready. pick your mode.", tone: "ok" },
  ] as const,
  cards: [
    {
      id: "classic",
      mode: "normal",
      title: "Quick tour",
      description: "Experience, impact, and resume. Fast and scannable.",
      hint: "press 1",
    },
    {
      id: "explore",
      mode: "dev",
      title: "Explore",
      description: "Boot the desktop OS. Drag windows, open the terminal.",
      hint: "press 2",
    },
  ] as const,
};

type BootLine = (typeof BOOT_CONFIG.lines)[number];

const FULL_TEXT = BOOT_CONFIG.lines.map((line) => line.text).join("\n");
const TOTAL_CHARS = FULL_TEXT.length;
const LINE_STARTS = BOOT_CONFIG.lines.map((_, index) =>
  BOOT_CONFIG.lines.slice(0, index).reduce((sum, line) => sum + line.text.length + 1, 0)
);

function renderLineText(line: BootLine, visible: string) {
  if (line.tone === "ok") return visible;
  return visible.split(/(\[ ok \])/g).map((part, index) =>
    part === "[ ok ]" ? (
      <span key={index} className="text-[var(--boot-ok)]">
        {part}
      </span>
    ) : (
      part
    )
  );
}

export default function BootScreen({
  onSelect,
}: {
  onSelect: (mode: "normal" | "dev") => void;
}) {
  const firstCardRef = useRef<HTMLButtonElement>(null);
  const [visibleChars, setVisibleChars] = useState(0);
  const [cardsShown, setCardsShown] = useState(false);
  const [skipRequested, setSkipRequested] = useState(false);

  const skip = useCallback(() => {
    try {
      sessionStorage.setItem("bootSeen", "1");
    } catch {
      // sessionStorage can be unavailable in privacy-restricted contexts
    }
    setSkipRequested(true);
    setVisibleChars(TOTAL_CHARS);
    setCardsShown(true);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visited = false;
    try {
      visited = sessionStorage.getItem("bootSeen") === "1";
    } catch {
      visited = false;
    }

    if (skipRequested) return;

    if (visited || mq.matches) {
      try {
        sessionStorage.setItem("bootSeen", "1");
      } catch {
        // ignore
      }
      const timer = window.setTimeout(() => {
        setVisibleChars(TOTAL_CHARS);
        setCardsShown(true);
      }, 0);
      return () => window.clearTimeout(timer);
    }

    let current = 0;
    let timer = 0;

    const tick = () => {
      current += 1;
      setVisibleChars(current);

      if (current >= TOTAL_CHARS) {
        try {
          sessionStorage.setItem("bootSeen", "1");
        } catch {
          // ignore
        }
        setCardsShown(true);
        return;
      }

      const delay =
        FULL_TEXT[current - 1] === "\n"
          ? BOOT_CONFIG.newlineDelayMs
          : BOOT_CONFIG.charDelayMs;
      timer = window.setTimeout(tick, delay);
    };

    timer = window.setTimeout(tick, BOOT_CONFIG.initialDelayMs);
    return () => window.clearTimeout(timer);
  }, [skipRequested]);

  useEffect(() => {
    if (!cardsShown) return;
    firstCardRef.current?.focus({ preventScroll: true });
  }, [cardsShown]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;

      if (!cardsShown) {
        if (event.key === "Enter" || event.key === "Escape") {
          event.preventDefault();
          skip();
        }
        return;
      }

      if (event.key === "1") {
        event.preventDefault();
        onSelect("normal");
      } else if (event.key === "2") {
        event.preventDefault();
        onSelect("dev");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cardsShown, onSelect, skip]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches && !cardsShown) skip();
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [cardsShown, skip]);

  let cursorLine = 0;
  for (let index = 0; index < BOOT_CONFIG.lines.length; index += 1) {
    if (visibleChars >= LINE_STARTS[index]) cursorLine = index;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Preeta OS landing screen"
      className="boot-screen fixed inset-0 z-[100000] overflow-y-auto overflow-x-hidden font-sans"
    >
      <div className="flex min-h-full w-full items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full max-w-2xl">
          <div className="mb-4 flex items-center justify-between gap-4">
            <span className="font-mono text-xs text-[var(--boot-page-muted)] sm:text-sm">
              {BOOT_CONFIG.label}
            </span>
            <button
              type="button"
              onClick={skip}
              aria-label="Skip boot animation (Enter)"
              aria-keyshortcuts="Enter Escape"
              className="boot-skip inline-flex items-center gap-2 rounded-md px-1 py-0.5 font-mono text-xs text-[var(--boot-page-muted)] transition-colors hover:text-[var(--boot-page-text)]"
            >
              {BOOT_CONFIG.skipLabel}
              <kbd
                aria-hidden="true"
                className="rounded border border-[var(--boot-page-border)] px-1.5 py-0.5 font-mono text-[10px] leading-none text-[var(--boot-keycap)]"
              >
                {BOOT_CONFIG.skipHint}
              </kbd>
            </button>
          </div>

          <div className="sr-only" role="log" aria-live="polite" aria-atomic="true">
            {BOOT_CONFIG.lines.map((line) => (
              <p key={line.id}>{line.text}</p>
            ))}
          </div>

          <div
            aria-hidden="true"
            className="mb-8 min-h-[18rem] rounded-xl border border-[var(--boot-border)] bg-[var(--boot-surface)] p-4 font-mono text-[13px] leading-7 text-[var(--boot-text)] sm:min-h-[12.5rem] sm:text-sm"
          >
            {BOOT_CONFIG.lines.map((line, index) => {
              if (index > cursorLine) return null;
              const typedCount = Math.min(
                Math.max(visibleChars - LINE_STARTS[index], 0),
                line.text.length
              );
              const visible = line.text.slice(0, typedCount);
              const toneClass =
                line.tone === "ok"
                  ? "text-[var(--boot-ok)]"
                  : line.tone === "muted"
                    ? "text-[var(--boot-text-muted)]"
                    : "text-[var(--boot-text)]";

              return (
                <div key={line.id} className={`whitespace-pre-wrap break-words ${toneClass}`}>
                  {renderLineText(line, visible)}
                  {index === cursorLine && <span className="boot-cursor" aria-hidden="true" />}
                </div>
              );
            })}
          </div>

          {cardsShown && (
            <>
              <h1 className="text-[clamp(1.9rem,5vw,2.6rem)] font-extrabold leading-tight tracking-[-0.03em] text-[var(--boot-page-text)]">
                {BOOT_CONFIG.name}
              </h1>
              <p className="mt-1 text-sm text-[var(--boot-page-muted)] sm:text-base">
                {BOOT_CONFIG.tagline}
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {BOOT_CONFIG.cards.map((card, index) => (
                  <button
                    key={card.id}
                    ref={index === 0 ? firstCardRef : undefined}
                    type="button"
                    onClick={() => onSelect(card.mode)}
                    aria-keyshortcuts={String(index + 1)}
                    className={`boot-card${index === 0 ? " boot-card-primary" : ""}`}
                  >
                    <span className="block text-base font-bold leading-snug text-[var(--boot-text)]">
                      {card.title}
                    </span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-[var(--boot-text-muted)]">
                      {card.description}
                    </span>
                    <kbd className="boot-keycap mt-5 inline-block rounded-md border px-2 py-0.5 font-mono text-[10px] leading-none">
                      {card.hint}
                    </kbd>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <style jsx>{`
        .boot-screen {
          background-color: var(--boot-bg);
          background-image: radial-gradient(
            70% 55% at 50% 0%,
            color-mix(in srgb, var(--boot-accent) 6%, transparent),
            transparent 70%
          );
        }
        .boot-skip:focus-visible {
          outline: 2px solid var(--boot-keycap);
          outline-offset: 2px;
        }
        .boot-cursor {
          display: inline-block;
          width: 0.5rem;
          height: 1.05em;
          margin-left: 2px;
          vertical-align: -0.15em;
          background-color: var(--boot-accent);
          animation: bootBlink 1s steps(1, end) infinite;
        }
        .boot-card {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          width: 100%;
          height: 100%;
          padding: 1.25rem;
          text-align: left;
          border-radius: 12px;
          border: 1px solid var(--boot-border);
          background-color: var(--boot-surface);
          transition: border-color 160ms ease;
          cursor: pointer;
        }
        .boot-card-primary {
          border-color: var(--boot-accent);
        }
        .boot-card:hover,
        .boot-card:focus-visible {
          border-color: var(--boot-accent);
          outline: 2px solid var(--boot-accent);
          outline-offset: 2px;
        }
        .boot-keycap {
          border-color: var(--boot-border);
          color: var(--boot-accent);
          background-color: transparent;
        }
        @keyframes bootBlink {
          0%,
          49% {
            opacity: 1;
          }
          50%,
          100% {
            opacity: 0;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .boot-cursor {
            animation: none;
            opacity: 1;
          }
          .boot-card {
            transition: none;
          }
        }
      `}</style>
    </div>
  );
}
