"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  FolderGit2,
  Mail,
  Moon,
  Search,
  Terminal,
} from "lucide-react";
import { navItems, profile } from "@/components/constants/data";

type PaletteCommand = {
  id: string;
  label: string;
  hint?: string;
  keywords?: string;
  icon: React.ReactNode;
  run: () => void;
};

export default function CommandPalette({
  open,
  onClose,
  onSetViewMode,
}: {
  open: boolean;
  onClose: () => void;
  onSetViewMode: (mode: "normal" | "dev") => void;
}) {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  };

  const commands = useMemo<PaletteCommand[]>(() => {
    const sectionCommands: PaletteCommand[] = navItems.map((item) => ({
      id: `section-${item.id}`,
      label: `Jump to ${item.label}`,
      hint: "Section",
      keywords: `go navigate ${item.label}`,
      icon: <ArrowUpRight className="h-4 w-4" />,
      run: () => scrollToSection(item.id),
    }));

    const format = (n: number) => `${n}%`;
    void format;

    return [
      ...sectionCommands,
      {
        id: "resume",
        label: "Download resume",
        hint: "PDF",
        keywords: "cv download pdf resume",
        icon: <Download className="h-4 w-4" />,
        run: () => {
          const link = document.createElement("a");
          link.href = profile.resumeUrl;
          link.download = profile.resumeFileName;
          link.click();
        },
      },
      {
        id: "email",
        label: "Copy email address",
        hint: profile.email,
        keywords: "email contact mail copy",
        icon: <Copy className="h-4 w-4" />,
        run: () => {
          void navigator.clipboard?.writeText(profile.email).then(() => {
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1600);
          });
        },
      },
      {
        id: "mailto",
        label: "Send an email",
        hint: "mailto",
        keywords: "email contact hire reach out",
        icon: <Mail className="h-4 w-4" />,
        run: () => {
          window.location.href = `mailto:${profile.email}`;
        },
      },
      {
        id: "stategap",
        label: "Read the StateGap case study",
        hint: "Rust CLI",
        keywords: "project stategap rust docker case study",
        icon: <FileText className="h-4 w-4" />,
        run: () => router.push("/work/stategap"),
      },
      {
        id: "github",
        label: "Open GitHub",
        hint: "@pretzel2001",
        keywords: "github code repositories social",
        icon: <FolderGit2 className="h-4 w-4" />,
        run: () => window.open(profile.github, "_blank", "noopener,noreferrer"),
      },
      {
        id: "linkedin",
        label: "Open LinkedIn",
        hint: "in/anannyapreeta",
        keywords: "linkedin social network connect",
        icon: <ArrowUpRight className="h-4 w-4" />,
        run: () => window.open(profile.linkedin, "_blank", "noopener,noreferrer"),
      },
      {
        id: "dev",
        label: "Switch to Dev Mode",
        hint: "Desktop OS",
        keywords: "dev terminal desktop os view mode",
        icon: <Terminal className="h-4 w-4" />,
        run: () => onSetViewMode("dev"),
      },
      {
        id: "theme",
        label: `Switch to ${theme === "dark" ? "light" : "dark"} theme`,
        hint: "Appearance",
        keywords: "theme dark light appearance toggle",
        icon: <Moon className="h-4 w-4" />,
        run: () => setTheme(theme === "dark" ? "light" : "dark"),
      },
    ];
  }, [onSetViewMode, router, theme, setTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((command) =>
      `${command.label} ${command.hint ?? ""} ${command.keywords ?? ""}`
        .toLowerCase()
        .includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const selected = listRef.current?.querySelector<HTMLElement>(
      `[data-palette-index="${index}"]`
    );
    selected?.scrollIntoView({ block: "nearest" });
  }, [index, open]);

  if (!open) return null;

  const execute = (command: PaletteCommand | undefined) => {
    if (!command) return;
    command.run();
    if (command.id !== "email") onClose();
  };

  return (
    <div
      className="palette-backdrop fixed inset-0 z-[90000] flex items-start justify-center bg-black/55 px-4 pt-[12vh] backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="palette-panel w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] shadow-[0_30px_90px_-20px_rgba(0,0,0,0.6)]"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            onClose();
          } else if (event.key === "ArrowDown") {
            event.preventDefault();
            setIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
          } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setIndex((i) =>
              filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
            );
          } else if (event.key === "Enter") {
            event.preventDefault();
            execute(filtered[index]);
          }
        }}
      >
        <div className="flex items-center gap-3 border-b border-[var(--color-border)] px-4">
          <Search className="h-4 w-4 shrink-0 text-[var(--color-text-muted)]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setIndex(0);
            }}
            placeholder="Jump to a section, download resume, copy email…"
            className="h-14 w-full bg-transparent text-sm text-[var(--color-text-primary)] outline-none placeholder:text-[var(--color-text-muted)]"
            aria-label="Search commands"
            autoComplete="off"
            spellCheck={false}
          />
          <kbd className="hidden shrink-0 rounded border border-[var(--color-border)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--color-text-muted)] sm:block">
            ESC
          </kbd>
        </div>

        <div
          ref={listRef}
          role="listbox"
          aria-label="Commands"
          className="max-h-[min(60vh,420px)] overflow-y-auto p-2"
        >
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-[var(--color-text-muted)]">
              No commands match &ldquo;{query}&rdquo;.
            </p>
          ) : (
            filtered.map((command, i) => (
              <button
                key={command.id}
                type="button"
                role="option"
                aria-selected={i === index}
                data-palette-index={i}
                onMouseMove={() => setIndex(i)}
                onClick={() => execute(command)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                  i === index
                    ? "bg-[var(--portfolio-surface-purple)] text-[var(--color-text-primary)]"
                    : "text-[var(--color-text-secondary)] hover:bg-[var(--color-surface)]"
                }`}
              >
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border ${
                    i === index
                      ? "border-[var(--portfolio-purple)]/40 bg-[var(--color-bg)] text-[var(--portfolio-purple)]"
                      : "border-[var(--color-border)] bg-[var(--color-surface)]"
                  }`}
                >
                  {command.id === "email" && copied ? (
                    <Check className="h-4 w-4 text-[var(--warm-ok-strong)]" />
                  ) : (
                    command.icon
                  )}
                </span>
                <span className="flex-1 text-sm font-medium">
                  {command.id === "email" && copied ? "Email copied!" : command.label}
                </span>
                {command.hint ? (
                  <span className="hidden truncate font-mono text-[11px] text-[var(--color-text-muted)] sm:block">
                    {command.hint}
                  </span>
                ) : null}
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--color-border)] px-4 py-2 text-[11px] text-[var(--color-text-muted)]">
          <span className="hidden sm:inline">↑↓ navigate · ↵ select · esc close</span>
          <span className="font-mono">Anannya Preeta · Command</span>
        </div>
      </div>

      <style jsx>{`
        .palette-backdrop {
          animation: fadeIn 0.18s ease both;
        }
        .palette-panel {
          animation: paletteIn 0.28s cubic-bezier(0.34, 1.36, 0.64, 1) both;
        }
        @keyframes paletteIn {
          from {
            opacity: 0;
            transform: translateY(-12px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .palette-backdrop,
          .palette-panel {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
