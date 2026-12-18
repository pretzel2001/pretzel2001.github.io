"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Clock, Copy, Mail, MapPin } from "lucide-react";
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
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -right-20 h-72 w-72 rounded-full bg-blue-500/15 blur-3xl"
        />

        <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title={
                <>
                  Let&apos;s build something
                  <br />
                  <span className="text-gradient">worth shipping.</span>
                </>
              }
              description="Whether it's a full-stack role, a product idea, or just a hello — my inbox is open. I usually reply within a day."
            />

            <Reveal delay={100}>
              <div className="mt-7 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-secondary)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--portfolio-purple)]" aria-hidden="true" />
                  {profile.location}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-secondary)]">
                  <Clock className="h-3.5 w-3.5 text-[var(--portfolio-purple)]" aria-hidden="true" />
                  {profile.workPreference}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  {profile.availability}
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={140}>
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-purple-600/15 to-blue-500/15 text-[var(--portfolio-purple)]">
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
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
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
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#0a66c2]/12 text-[#0a66c2] dark:text-[#6aa3f8]">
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
                className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-500 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-purple-500/30"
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
