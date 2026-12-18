"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Download,
} from "lucide-react";
import { CountUp, Magnetic, Reveal, TextReveal, TiltCard } from "@/components/motion";
import { profile, stats } from "@/components/constants/data";

const socialPaths: Record<string, string> = {
  LinkedIn:
    "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z M2 9h4v12H2z M4 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  GitHub:
    "M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4 M9 18c-4.51 2-5-2-7-2",
  Email:
    "M22 6 12 13 2 6 M2 4h20v16H2z",
};

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard
      ?.writeText(profile.email)
      .then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      })
      .catch(() => undefined);
  };

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative overflow-hidden pb-14 pt-28 md:pb-20 md:pt-36"
    >
      {/* Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 opacity-70" />
        <div className="hero-blob hero-blob-a" />
        <div className="hero-blob hero-blob-b" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--color-bg)] to-transparent" />
      </div>

      <div className="shell">
        <div className="grid items-center gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
          {/* Copy */}
          <div>
            <Reveal>
              <p className="mb-5 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-surface)_75%,transparent)] px-3.5 py-1.5 text-xs font-medium text-[var(--color-text-secondary)] backdrop-blur-sm">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="ping-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="font-semibold text-[var(--color-text-primary)]">
                  {profile.availability}
                </span>
                <span className="text-[var(--color-text-muted)]">·</span>
                <span>{profile.location}</span>
                <span className="text-[var(--color-text-muted)]">·</span>
                <span>{profile.timezone}</span>
              </p>
            </Reveal>

            <Reveal delay={60}>
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                Hi, I&apos;m {profile.name}
              </p>
            </Reveal>

            <h1 className="mb-5 text-[clamp(2.35rem,6.2vw,4.25rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[var(--color-text-primary)]">
              <TextReveal as="span" className="block" text="Full-Stack Engineer" />
              <TextReveal
                as="span"
                className="text-gradient block"
                text="& Interface Designer"
                delay={180}
              />
            </h1>

            <Reveal delay={140}>
              <p className="max-w-xl text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-[1.05rem]">
                {profile.pitch}
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <a
                    href={profile.resumeUrl}
                    download={profile.resumeFileName}
                    className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-purple-500/25 transition-shadow hover:shadow-xl hover:shadow-purple-500/35"
                  >
                    <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                    Download Resume
                  </a>
                </Magnetic>

                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-3 text-sm font-semibold text-[var(--color-text-primary)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--portfolio-purple)]/50"
                >
                  View my work
                  <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
                  aria-label={`Copy email address ${profile.email}`}
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  <span className="font-mono text-xs">
                    {copied ? "Copied!" : profile.email}
                  </span>
                </button>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <div className="mt-7 flex items-center gap-2">
                {(["LinkedIn", "GitHub", "Email"] as const).map((key) => {
                  const href =
                    key === "LinkedIn"
                      ? profile.linkedin
                      : key === "GitHub"
                        ? profile.github
                        : `mailto:${profile.email}`;
                  return (
                    <a
                      key={key}
                      href={href}
                      target={key === "Email" ? undefined : "_blank"}
                      rel={key === "Email" ? undefined : "noopener noreferrer"}
                      aria-label={
                        key === "Email"
                          ? "Send an email"
                          : `Open ${key} profile`
                      }
                      className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--portfolio-purple)]/50 hover:text-[var(--portfolio-purple)]"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d={socialPaths[key]} />
                      </svg>
                    </a>
                  );
                })}
                <span className="ml-1 text-xs text-[var(--color-text-muted)]">
                  Let&apos;s connect
                </span>
              </div>
            </Reveal>
          </div>

          {/* Portrait */}
          <Reveal delay={160} className="relative mx-auto w-full max-w-[360px] lg:max-w-[420px]">
            <TiltCard className="relative" maxTilt={5}>
              <div
                aria-hidden="true"
                className="absolute -inset-5 -z-10 rounded-[2.5rem] bg-gradient-to-br from-purple-500/30 via-blue-500/15 to-transparent blur-2xl"
              />
              <div className="portrait-frame relative overflow-hidden rounded-[2rem] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.5)]">
                <Image
                  src="/images/profilepic.webp"
                  alt={`Portrait of ${profile.name}`}
                  width={720}
                  height={720}
                  priority
                  sizes="(max-width: 1024px) 360px, 420px"
                  className="aspect-square w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-xl border border-white/15 bg-black/35 px-3.5 py-2.5 text-white backdrop-blur-md">
                  <div>
                    <p className="text-xs font-bold leading-tight">{profile.name}</p>
                    <p className="font-mono text-[10px] text-white/70">
                      {profile.shortRole} · {profile.location}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/70" aria-hidden="true" />
                </div>
              </div>

              <span className="float-chip left-[-1.25rem] top-6 hidden sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                .NET · ASP.NET Core
              </span>
              <span className="float-chip float-chip-b right-[-1rem] bottom-24 hidden sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Rust CLI · Docker
              </span>
              <span className="float-chip float-chip-c left-[-0.75rem] bottom-14 hidden md:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                React · TypeScript
              </span>
            </TiltCard>
          </Reveal>
        </div>

        {/* Impact strip */}
        <Reveal delay={120}>
          <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-border)] sm:grid-cols-3 lg:grid-cols-5">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="group flex flex-col bg-[var(--color-bg)] px-5 py-5 transition-colors duration-300 hover:bg-[var(--color-surface)]"
              >
                <dt className="order-2 mt-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                  {stat.label}
                </dt>
                <dd className="order-1 text-2xl font-extrabold tracking-tight text-[var(--color-text-primary)] sm:text-[1.7rem]">
                  <CountUp
                    value={stat.value}
                    prefix={"prefix" in stat ? stat.prefix : ""}
                    suffix={stat.suffix}
                    className="tabular-nums"
                  />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <style jsx>{`
        .hero-blob {
          position: absolute;
          border-radius: 9999px;
          filter: blur(90px);
          opacity: 0.22;
          pointer-events: none;
        }
        .hero-blob-a {
          width: 34rem;
          height: 34rem;
          top: -14rem;
          right: -8rem;
          background: #7c3aed;
          animation: blobDrift 16s ease-in-out infinite alternate;
        }
        .hero-blob-b {
          width: 28rem;
          height: 28rem;
          bottom: -12rem;
          left: -8rem;
          background: #3b82f6;
          animation: blobDrift 20s ease-in-out infinite alternate-reverse;
        }
        .ping-ring {
          animation: pulseRing 1.9s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        .portrait-frame {
          transform: translateZ(30px);
        }
        .float-chip {
          position: absolute;
          align-items: center;
          gap: 0.45rem;
          border-radius: 0.75rem;
          border: 1px solid var(--color-border);
          background: color-mix(in srgb, var(--color-bg) 82%, transparent);
          padding: 0.45rem 0.7rem;
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          font-weight: 600;
          color: var(--color-text-secondary);
          box-shadow: 0 12px 30px -12px rgba(0, 0, 0, 0.35);
          backdrop-filter: blur(10px);
          animation: floatSlow 6s ease-in-out infinite;
          white-space: nowrap;
        }
        .float-chip-b {
          animation-delay: -2s;
        }
        .float-chip-c {
          animation-delay: -4s;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-blob,
          .ping-ring,
          .float-chip {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
