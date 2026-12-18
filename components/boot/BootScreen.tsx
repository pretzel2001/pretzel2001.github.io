"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Briefcase, Terminal } from "lucide-react";
import { profile } from "@/components/constants/data";

const BOOT_LINES = [
  { text: "preeta.os — booting portfolio...", tone: "muted" },
  { text: "→ loading profile: Anannya Preeta", tone: "accent" },
  { text: "→ role: Full-Stack Engineer & Interface Designer", tone: "default" },
  { text: "→ stack: .NET · React · TypeScript · Rust", tone: "default" },
  { text: "✓ system ready. choose your view.", tone: "ok" },
] as const;

export default function BootScreen({
  onSelect,
}: {
  onSelect: (mode: "normal" | "dev") => void;
}) {
  const firstButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    firstButtonRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "1" || event.key === "Enter" || event.key === "Escape") {
        event.preventDefault();
        onSelect("normal");
      } else if (event.key === "2") {
        event.preventDefault();
        onSelect("dev");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onSelect]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Choose your view of Anannya Preeta's portfolio"
      className="boot-screen fixed inset-0 z-[100000] flex items-center justify-center overflow-hidden bg-[#08090d] px-5 font-mono text-zinc-200"
    >
      <div className="boot-glow boot-glow-a" aria-hidden="true" />
      <div className="boot-glow boot-glow-b" aria-hidden="true" />

      <div className="relative w-full max-w-2xl">
        <div className="mb-5 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-zinc-500">
          <span>preeta.os · v2.0</span>
          <button
            type="button"
            onClick={() => onSelect("normal")}
            className="rounded-md px-2 py-1 text-[11px] tracking-[0.12em] text-zinc-400 transition-colors hover:bg-white/5 hover:text-zinc-200"
          >
            Skip ↵
          </button>
        </div>

        <div className="mb-8 min-h-[8.5rem] rounded-xl border border-white/10 bg-white/[0.03] p-4 text-[13px] leading-7 shadow-2xl backdrop-blur-sm sm:text-sm">
          {BOOT_LINES.map((line, index) => (
            <p
              key={line.text}
              className={`boot-line ${
                line.tone === "accent"
                  ? "text-purple-300"
                  : line.tone === "ok"
                    ? "text-emerald-400"
                    : line.tone === "muted"
                      ? "text-zinc-500"
                      : "text-zinc-300"
              }`}
              style={{ animationDelay: `${index * 90}ms` }}
            >
              {line.text}
            </p>
          ))}
          <span className="inline-block h-4 w-2 animate-pulse bg-purple-400 align-middle" aria-hidden="true" />
        </div>

        <h1 className="boot-title mb-2 font-sans text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          {profile.name}
        </h1>
        <p className="boot-title mb-7 font-sans text-sm text-zinc-400 sm:text-base" style={{ animationDelay: "120ms" }}>
          {profile.role}
        </p>

        <div className="grid gap-3 sm:grid-cols-2">
          <button
            ref={firstButtonRef}
            type="button"
            onClick={() => onSelect("normal")}
            className="boot-card group flex items-start gap-3 rounded-xl border border-purple-400/30 bg-purple-500/10 p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-400/70 hover:bg-purple-500/20"
            style={{ animationDelay: "180ms" }}
          >
            <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-purple-500/20 text-purple-300">
              <Briefcase className="h-4 w-4" />
            </span>
            <span>
              <span className="flex items-center gap-2 font-sans text-sm font-bold text-white">
                I&apos;m hiring
                <ArrowRight className="h-3.5 w-3.5 text-purple-300 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <span className="mt-1 block font-sans text-xs leading-relaxed text-zinc-400">
                Fast, scannable overview — experience, impact, resume.
              </span>
              <kbd className="mt-2 inline-block rounded border border-white/15 px-1.5 py-0.5 text-[10px] text-zinc-400">
                press 1
              </kbd>
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelect("dev")}
            className="boot-card group flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/50 hover:bg-emerald-400/10"
            style={{ animationDelay: "250ms" }}
          >
            <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-emerald-400/15 text-emerald-300">
              <Terminal className="h-4 w-4" />
            </span>
            <span>
              <span className="flex items-center gap-2 font-sans text-sm font-bold text-white">
                I&apos;m a developer
                <ArrowRight className="h-3.5 w-3.5 text-emerald-300 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <span className="mt-1 block font-sans text-xs leading-relaxed text-zinc-400">
                Boot the desktop OS — drag windows, use the terminal.
              </span>
              <kbd className="mt-2 inline-block rounded border border-white/15 px-1.5 py-0.5 text-[10px] text-zinc-400">
                press 2
              </kbd>
            </span>
          </button>
        </div>
      </div>

      <style jsx>{`
        .boot-screen {
          animation: bootFade 0.35s ease both;
        }
        .boot-line {
          opacity: 0;
          animation: bootLine 0.3s ease forwards;
        }
        .boot-title {
          opacity: 0;
          animation: bootUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          animation-delay: 80ms;
        }
        .boot-card {
          opacity: 0;
          animation: bootUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .boot-glow {
          position: absolute;
          width: 46vw;
          height: 46vw;
          border-radius: 9999px;
          filter: blur(110px);
          opacity: 0.28;
          pointer-events: none;
        }
        .boot-glow-a {
          top: -18vw;
          left: -10vw;
          background: #7c3aed;
          animation: bootDrift 14s ease-in-out infinite alternate;
        }
        .boot-glow-b {
          bottom: -22vw;
          right: -12vw;
          background: #4f8ef7;
          animation: bootDrift 18s ease-in-out infinite alternate-reverse;
        }
        @keyframes bootFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes bootLine {
          from { opacity: 0; transform: translateX(-6px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes bootUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bootDrift {
          from { transform: translate3d(0, 0, 0) scale(1); }
          to { transform: translate3d(6%, 5%, 0) scale(1.12); }
        }
        @media (prefers-reduced-motion: reduce) {
          .boot-screen,
          .boot-line,
          .boot-title,
          .boot-card {
            opacity: 1;
            animation: none;
          }
          .boot-glow {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
