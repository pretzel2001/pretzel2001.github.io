"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { profile } from "@/components/constants/data";

export default function Contact() {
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
    <section id="contact" className="scroll-mt-24 py-20 md:py-24">
      <div className="contact-panel relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-7 sm:p-10 md:p-12">
        <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title={
                <>
                  Let&apos;s build something
                  <br />
                  <span className="text-[var(--portfolio-purple)]">worth shipping.</span>
                </>
              }
              description="Whether it's a full-stack role, a product idea, or just a hello, my inbox is open. I usually reply within a day."
            />
          </div>

          <Reveal delay={140}>
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--portfolio-purple)]/10 text-[var(--portfolio-purple)]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                    Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="block truncate text-sm font-semibold text-[var(--color-text-primary)] transition-colors hover:text-[var(--portfolio-purple)]"
                  >
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] px-3 py-2 text-xs font-semibold text-[var(--color-text-secondary)] transition-all hover:border-[var(--portfolio-purple)]/50 hover:text-[var(--portfolio-purple)]"
                  aria-label={copied ? "Email copied" : "Copy email address"}
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[var(--warm-ok-strong)]" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--portfolio-purple)]/40"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--portfolio-purple)]/10 text-[var(--portfolio-purple)] ring-1 ring-inset ring-[var(--color-border)]">
                    <FaLinkedin size={18} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-[var(--color-text-primary)]">
                      LinkedIn
                    </span>
                    <span className="block truncate text-xs text-[var(--color-text-muted)]">
                      in/anannyapreeta
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--color-text-muted)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--portfolio-purple)]/40"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--color-surface)] text-[var(--color-text-primary)] ring-1 ring-inset ring-[var(--color-border)]">
                    <FaGithub size={18} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-[var(--color-text-primary)]">
                      GitHub
                    </span>
                    <span className="block truncate text-xs text-[var(--color-text-muted)]">
                      @pretzel2001
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--color-text-muted)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              </div>

              <a
                href={`mailto:${profile.email}?subject=Let%27s%20work%20together`}
                className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--portfolio-accent)] px-5 py-3.5 text-sm font-bold text-[var(--warm-on-accent)] shadow-[3px_3px_0_0_var(--warm-ink-shadow)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-95"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Say hello
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
