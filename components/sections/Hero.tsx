"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowDown, Check, Copy, Download } from "lucide-react";
import { CountUp, Magnetic, Reveal, TextReveal } from "@/components/motion";
import { profile } from "@/components/constants/data";

const STATUS_LABEL = "Open to work";

const HERO_STATS = [
  {
    value: 500,
    suffix: "+",
    label: "Dealers on the analytics platform",
    context: "Berger Paints dealer network",
  },
  {
    value: 35,
    suffix: "%",
    label: "Faster SQL data retrieval",
    context: "Query and data-access tuning",
  },
  {
    value: 10,
    suffix: "+ hrs/week",
    label: "Manual data entry reclaimed",
    context: "Automated R&D and QA logging",
  },
] as const;

const socialPaths: Record<string, string> = {
  LinkedIn:
    "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z M2 9h4v12H2z M4 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  GitHub:
    "M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4 M9 18c-4.51 2-5-2-7-2",
  Email: "M22 6 12 13 2 6 M2 4h20v16H2z",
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
      className="hero-scope relative overflow-hidden bg-hero-bg pb-14 pt-28 text-hero-text md:pb-20 md:pt-36"
    >
      {/* Backdrop: warm base + very faint grid, no gradients or blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-grid absolute inset-0" />
      </div>

      <div className="shell">
        <div className="grid items-center gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
          {/* Copy */}
          <div>
            <Reveal>
              <p className="mb-6 flex items-center gap-2.5 font-mono text-xs text-hero-text-muted">
                <span aria-hidden="true" className="h-px w-6 bg-hero-accent" />
                Full-stack engineer · Dhaka
              </p>
            </Reveal>

            <h1 className="mb-5 text-[clamp(2.1rem,4.6vw,3.45rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-hero-text">
              <TextReveal as="span" className="block" text="Hi, I'm Preeta." />{" "}
              <TextReveal
                as="span"
                className="block"
                text="I build enterprise software."
                delay={110}
              />
            </h1>

            <Reveal delay={140}>
              <p className="max-w-xl text-base leading-relaxed text-hero-text-secondary sm:text-[1.05rem]">
                .NET, React, SQL Server and SAP integrations for enterprise teams.
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <a
                    href="#projects"
                    className="group inline-flex items-center gap-2 rounded-lg bg-hero-accent px-5 py-3 text-sm font-bold text-hero-on-accent shadow-[3px_3px_0_0_var(--hero-chip-shadow)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-95"
                  >
                    See what I&apos;ve shipped
                    <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                  </a>
                </Magnetic>

                <a
                  href={profile.resumeUrl}
                  download={profile.resumeFileName}
                  className="group inline-flex items-center gap-2 rounded-lg border border-[color-mix(in_srgb,var(--hero-text)_30%,transparent)] px-5 py-3 text-sm font-semibold text-hero-text transition-all duration-300 hover:-translate-y-0.5 hover:border-hero-accent hover:text-hero-accent-strong"
                >
                  <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                  Download resume
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-medium text-hero-text-secondary transition-colors hover:text-hero-text"
                  aria-label={`Copy email address ${profile.email}`}
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-hero-accent-strong" />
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
                        key === "Email" ? "Send an email" : `Open ${key} profile`
                      }
                      className="grid h-9 w-9 place-items-center rounded-lg border border-hero-border bg-hero-surface text-hero-text-secondary transition-all duration-300 hover:-translate-y-0.5 hover:border-hero-accent hover:text-hero-accent-strong"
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
              </div>
            </Reveal>
          </div>

          {/* Portrait */}
          <div className="hero-portrait relative mx-auto w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[400px]">
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-3 h-full w-full rounded-[12px] bg-[#F2A93B]"
              />
              <Image
                src="/images/profilepic.webp"
                alt="Portrait of Anannya Preeta"
                width={860}
                height={737}
                priority
                sizes="(max-width: 640px) 280px, (max-width: 1024px) 340px, 400px"
                className="relative block h-auto w-full rounded-[12px]"
              />
            </div>

            <span className="hero-status relative mt-5 inline-flex items-center gap-2 whitespace-nowrap rounded-[8px] border-[1.5px] border-[#F2A93B] bg-[#1C1815] px-2.5 py-1.5 font-mono text-[11px] font-medium leading-none tracking-[0.01em] text-[#F3E9D2] sm:absolute sm:bottom-0 sm:left-0 sm:mt-0 sm:-translate-x-3 sm:translate-y-1/2">
              <span
                className="hero-status-dot inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#4FD1B5]"
                aria-hidden="true"
              />
              {STATUS_LABEL}
            </span>
          </div>
        </div>

        {/* Impact strip */}
        <Reveal delay={120}>
          <dl className="mt-16 grid gap-8 border-t-2 border-hero-accent pt-8 sm:grid-cols-3 sm:gap-0">
            {HERO_STATS.map((stat, index) => (
              <div
                key={stat.label}
                className={`flex flex-col sm:pl-8 ${
                  index === 0 ? "sm:pl-0" : "sm:border-l sm:border-hero-border"
                }`}
              >
                <dd className="order-1 text-3xl font-extrabold tracking-tight text-hero-text tabular-nums sm:text-[2rem]">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </dd>
                <dt className="order-2 mt-2 text-sm font-semibold text-hero-text-muted">
                  <span className="block">{stat.label}</span>
                  <span className="mt-1 block text-xs font-normal text-hero-text-muted">
                    {stat.context}
                  </span>
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <style jsx>{`
        .hero-grid {
          background-image:
            linear-gradient(
              to right,
              color-mix(in srgb, var(--hero-text) 4%, transparent) 1px,
              transparent 1px
            ),
            linear-gradient(
              to bottom,
              color-mix(in srgb, var(--hero-text) 4%, transparent) 1px,
              transparent 1px
            );
          background-size: 64px 64px;
          mask-image: radial-gradient(
            ellipse 80% 70% at 50% 20%,
            #000 20%,
            transparent 72%
          );
          opacity: 0.8;
        }
        .hero-scope :focus-visible {
          outline: 2px solid var(--hero-accent-strong);
          outline-offset: 3px;
        }
        .hero-scope ::selection {
          background: color-mix(in srgb, var(--hero-accent) 30%, transparent);
          color: var(--hero-text);
        }
        .hero-portrait {
          animation: heroPortraitFade 0.5s ease-out both;
        }
        .hero-status-dot {
          animation: heroStatusPulse 2.6s ease-in-out infinite;
        }
        @keyframes heroPortraitFade {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes heroStatusPulse {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.45;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-portrait,
          .hero-status-dot {
            animation: none;
          }
          .hero-status-dot {
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
}
