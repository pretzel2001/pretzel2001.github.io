"use client";

import { PenTool, Server, Sparkles, Terminal, type LucideIcon } from "lucide-react";
import { Reveal, TiltCard } from "@/components/motion";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { skillGroups } from "@/components/constants/data";

const icons: Record<string, LucideIcon> = {
  server: Server,
  pen: PenTool,
  terminal: Terminal,
  sparkles: Sparkles,
};

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-20 md:py-24">
      <SectionHeading
        eyebrow="Skills"
        title="What I work with"
        description="Depth where it counts: .NET services and React interfaces, with design craft and developer tooling around them."
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {skillGroups.map((group, index) => {
          const Icon = icons[group.icon] ?? Sparkles;
          return (
            <Reveal key={group.title} delay={index * 80}>
              <TiltCard className="h-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-[var(--color-text-primary)]">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {group.description}
                    </p>
                  </div>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-purple-600/15 to-blue-500/15 text-[var(--portfolio-purple)] ring-1 ring-inset ring-[var(--color-border)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-2.5 py-1 text-xs font-medium text-[var(--color-text-secondary)] transition-colors duration-200 hover:border-[var(--portfolio-purple)]/40 hover:text-[var(--portfolio-purple)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
