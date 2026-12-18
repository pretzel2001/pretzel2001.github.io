"use client";

import { GraduationCap, Award } from "lucide-react";
import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/shared/SectionHeading";

const educationData = [
  {
    degree: "BSc in Computer Science & Engineering",
    institution: "Independent University, Bangladesh",
    period: "2020 – 2024",
    detail: "CGPA 3.46",
    highlights: [
      "Software Engineering",
      "Cloud Computing",
      "Theory of Computation & Automata",
      "Special Topics in CSE",
    ],
  },
  {
    degree: "A Levels",
    institution: "Academia",
    period: "2019",
    detail: "",
    highlights: [],
  },
  {
    degree: "O Levels",
    institution: "Academia",
    period: "2017",
    detail: "",
    highlights: [],
  },
];

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 py-20 md:py-24">
      <SectionHeading
        eyebrow="Education"
        title="Academic background"
        description="A computer science foundation with a soft spot for software engineering and cloud systems."
      />

      <div className="mt-10 grid gap-4 md:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <article className="h-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-purple-600/15 to-blue-500/15 text-[var(--portfolio-purple)] ring-1 ring-inset ring-[var(--color-border)]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-bold leading-snug text-[var(--color-text-primary)]">
                    {educationData[0].degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--portfolio-purple)]">
                    {educationData[0].institution}
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1 font-mono text-[11px] text-[var(--color-text-secondary)]">
                  {educationData[0].period}
                </span>
                <span className="text-xs font-semibold text-[var(--portfolio-purple)]">
                  {educationData[0].detail}
                </span>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {educationData[0].highlights.map((course) => (
                <span
                  key={course}
                  className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--color-text-secondary)]"
                >
                  {course}
                </span>
              ))}
            </div>
          </article>
        </Reveal>

        <Reveal delay={110}>
          <div className="flex h-full flex-col justify-center gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
            <span className="mb-1 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              Schooling
            </span>
            {educationData.slice(1).map((item) => (
              <div
                key={item.degree}
                className="flex items-center justify-between gap-4 border-b border-[var(--color-border)] pb-3 last:border-b-0 last:pb-0"
              >
                <div>
                  <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                    {item.degree}
                  </p>
                  <p className="text-xs text-[var(--color-text-secondary)]">
                    {item.institution}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
                  {item.period}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
