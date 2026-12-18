"use client";

import Link from "next/link";
import { ArrowUpRight, CaseSensitive } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { Reveal, TiltCard } from "@/components/motion";
import { SectionHeading } from "@/components/shared/SectionHeading";
import StateGapCarousel from "@/components/content/StateGapCarousel";

const enterpriseProjects = [
  {
    index: "01",
    title: "Dealer Intelligence Dashboard",
    context: "Enterprise · Berger Paints Bangladesh",
    summary:
      "Engineered a high-performance analytics platform for a 500+ dealer network. Leveraging ASP.NET, SQL Server and the Google Maps API, I optimized geo-spatial data processing and regional reporting.",
    metrics: [
      { value: "500+", label: "dealers on the platform" },
      { value: "2 days → <30 min", label: "reporting turnaround" },
    ],
    tags: ["ASP.NET", "SQL Server", "Google Maps API", "Data Visualization"],
  },
  {
    index: "02",
    title: "R&D Process Log Automation",
    context: "Enterprise · Berger Paints Bangladesh",
    summary:
      "Developed a custom workflow automation system to modernize R&D operations — automated job scheduling and process tracking replaced manual data entry for QA and R&D teams.",
    metrics: [
      { value: "10+ hrs/wk", label: "manual time reclaimed" },
      { value: "0", label: "manual log entries left" },
    ],
    tags: ["ASP.NET Core", "Workflow Automation", "Scheduling", "Process Tracking"],
  },
  {
    index: "03",
    title: "Vendor Enlistment System",
    context: "Enterprise · Berger Paints Bangladesh",
    summary:
      "Architected a centralized vendor onboarding platform using ASP.NET Core and SharePoint integration. Digitizing multi-stage approval workflows replaced legacy paper-based processes.",
    metrics: [
      { value: "~60%", label: "procurement efficiency gain" },
      { value: "Paper → digital", label: "multi-stage approvals" },
    ],
    tags: ["ASP.NET Core", "SharePoint", "Workflow Digitization", "Approvals"],
  },
];

const stateGapHighlights = [
  {
    title: "Read-only by design",
    body: "Never modifies, restarts, or executes into containers.",
  },
  {
    title: "Works on distroless & scratch",
    body: "Reads live files through the Docker Engine archive API (bollard).",
  },
  {
    title: "Zero raw-content leakage",
    body: "Compares SHA-256 digests, revealing diffs only with --diff.",
  },
  {
    title: "CI-ready",
    body: "Structured --json output, --watch polling, and predictable exit codes.",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-20 md:py-24">
      <SectionHeading
        eyebrow="Projects"
        title="Selected work"
        description="Enterprise systems shipped to production, plus a developer tool built for the systems I run."
      />

      {/* Enterprise work */}
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {enterpriseProjects.map((project, index) => (
          <Reveal key={project.title} delay={index * 90} className="h-full">
            <TiltCard className="flex h-full flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold tracking-widest text-[var(--color-text-muted)]">
                  {project.index}
                </span>
                <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
                  Enterprise
                </span>
              </div>

              <h3 className="text-lg font-bold leading-snug text-[var(--color-text-primary)]">
                {project.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-[var(--portfolio-purple)]">
                {project.context}
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {project.summary}
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-[var(--color-border)] pt-4">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <dt className="sr-only">{metric.label}</dt>
                    <dd className="text-sm font-extrabold tracking-tight text-[var(--color-text-primary)]">
                      {metric.value}
                    </dd>
                    <dd className="mt-0.5 text-[11px] leading-snug text-[var(--color-text-muted)]">
                      {metric.label}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--color-text-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      {/* Personal / flagship */}
      <div className="mt-16">
        <Reveal>
          <div className="mb-5 flex items-center gap-3">
            <h3 className="text-lg font-bold text-[var(--color-text-primary)]">
              Personal &amp; open source
            </h3>
            <span className="h-px flex-1 bg-[var(--color-border)]" />
          </div>
        </Reveal>

        <Reveal delay={80}>
          <article className="featured-project relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-purple-500/15 blur-3xl"
            />
            <div className="relative grid gap-8 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-10">
              <div className="mx-auto w-full max-w-[360px]">
                <StateGapCarousel />
              </div>

              <div className="flex flex-col">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                    Featured · Systems
                  </span>
                  <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
                    Personal project
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="text-2xl font-extrabold tracking-tight text-[var(--color-text-primary)]">
                      StateGap
                    </h4>
                    <p className="mt-1 font-mono text-xs text-[var(--color-text-muted)]">
                      Docker Compose drift detector · Rust CLI
                    </p>
                  </div>
                  <a
                    href="https://github.com/pretzel2001/StateGap"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View StateGap on GitHub"
                    title="View on GitHub"
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-primary)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--portfolio-purple)] hover:text-[var(--portfolio-purple)]"
                  >
                    <FaGithub size={18} />
                  </a>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  Docker Compose can report a container as &ldquo;up-to-date&rdquo; while it
                  still serves stale config bytes. StateGap catches that: it compares
                  declared <code className="rounded bg-[var(--color-bg)] px-1 py-0.5 font-mono text-[0.85em] text-[var(--color-text-primary)]">file:</code> and inline{" "}
                  <code className="rounded bg-[var(--color-bg)] px-1 py-0.5 font-mono text-[0.85em] text-[var(--color-text-primary)]">content:</code> configs against the live container
                  filesystem and prints the exact{" "}
                  <code className="rounded bg-[var(--color-bg)] px-1 py-0.5 font-mono text-[0.85em] text-[var(--color-text-primary)]">--force-recreate</code> command
                  needed to fix the drift.
                </p>

                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {stateGapHighlights.map((item) => (
                    <li
                      key={item.title}
                      className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)]/60 p-3"
                    >
                      <p className="text-xs font-bold text-[var(--color-text-primary)]">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                        {item.body}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {["Rust", "Docker Engine API", "bollard", "CLI", "SHA-256", "CI/CD"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--color-text-secondary)]"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/work/stategap"
                    className="group inline-flex items-center gap-2 rounded-xl bg-[var(--color-text-primary)] px-4 py-2.5 text-xs font-bold text-[var(--color-bg)] transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    Read the case study
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <a
                    href="https://github.com/pretzel2001/StateGap"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-xs font-semibold text-[var(--color-text-primary)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--portfolio-purple)]/50"
                  >
                    <FaGithub size={14} />
                    Source on GitHub
                  </a>
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        <Reveal delay={120}>
          <p className="mt-5 flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
            <CaseSensitive className="h-3.5 w-3.5" aria-hidden="true" />
            More .NET projects are in progress — the enterprise work above is from my time at
            Berger Paints.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
