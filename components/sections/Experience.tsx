"use client";

import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { experience } from "@/components/constants/data";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-20 md:py-24">
      <SectionHeading
        eyebrow="Experience"
        title="Where I've worked"
        description="Two years building production systems end to end — from data models and APIs to polished interfaces."
      />

      <ol className="relative mt-12 space-y-6 before:absolute before:left-[19px] before:top-2 before:hidden before:h-[calc(100%-1rem)] before:w-px before:bg-gradient-to-b before:from-[var(--portfolio-purple)] before:via-[var(--color-border)] before:to-transparent sm:block">
        {experience.map((job, index) => (
          <Reveal key={job.company} delay={index * 90} as="li" className="relative">
            <div className="relative flex gap-5">
              <span
                aria-hidden="true"
                className="relative mt-5 hidden h-[39px] w-[39px] shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] sm:flex"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-purple-500 to-blue-400 shadow-[0_0_0_4px_color-mix(in_srgb,var(--portfolio-purple)_15%,transparent)]" />
              </span>

              <article className="group flex-1 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--portfolio-purple)]/40 hover:shadow-[0_20px_50px_-30px_var(--portfolio-purple)] sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <span
                      aria-hidden="true"
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-purple-600/15 to-blue-500/15 text-xs font-extrabold tracking-tight text-[var(--portfolio-purple)] ring-1 ring-inset ring-[var(--color-border)]"
                    >
                      {job.monogram}
                    </span>
                    <div>
                      <h3 className="text-base font-bold leading-snug text-[var(--color-text-primary)]">
                        {job.title}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[var(--portfolio-purple)]">
                        {job.company}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--color-text-secondary)]">
                    {job.period}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {job.summary}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {job.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--portfolio-purple)]/75"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {job.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--color-text-secondary)] transition-colors duration-200 group-hover:border-[var(--portfolio-purple)]/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
