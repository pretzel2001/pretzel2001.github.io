"use client";

import { MapPin, Clock, Target, Briefcase } from "lucide-react";
import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { profile } from "@/components/constants/data";

const quickFacts = [
  { icon: MapPin, label: "Based in", value: profile.location },
  { icon: Clock, label: "Timezone", value: profile.timezone },
  { icon: Target, label: "Focus", value: "Full-stack + interface design" },
  { icon: Briefcase, label: "Work style", value: "Remote-friendly, collaborative" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 md:py-24">
      <SectionHeading
        eyebrow="About"
        title={
          <>
            Engineer by training,
            <br />
            <span className="text-gradient">designer by instinct.</span>
          </>
        }
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <Reveal className="space-y-5 text-[15px] leading-7 text-[var(--color-text-secondary)]">
          <p>
            I&apos;m <strong className="font-semibold text-[var(--color-text-primary)]">Anannya Preeta</strong>, a
            full-stack engineer with a design lean. I build enterprise-grade web
            applications and data-driven systems — bridging complex backend
            architecture with interfaces that feel intuitive.
          </p>
          <p>
            Most recently at Berger Paints Bangladesh, I shipped three enterprise
            applications in the ASP.NET Core and React ecosystem: optimizing
            system performance, implementing robust RESTful APIs, and
            streamlining operational workflows through automation.
          </p>
          <p>
            I&apos;m most at home where the back end and the interface meet —
            whether that&apos;s a dealer analytics dashboard, an SAP OData
            integration, or a Rust CLI that catches configuration drift before it
            reaches production. I care about clean, maintainable code and
            measurable outcomes over cleverness.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {["Full-stack ownership", "Design systems", "Measured impact", "Developer tooling"].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 text-xs font-medium text-[var(--color-text-secondary)]"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-[var(--color-text-primary)]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Currently
            </h3>
            <ul className="space-y-3">
              {profile.currently.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-[var(--portfolio-purple)]"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[var(--color-border)] pt-5">
              {quickFacts.map((fact) => (
                <div key={fact.label}>
                  <dt className="mb-1 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                    <fact.icon className="h-3 w-3" aria-hidden="true" />
                    {fact.label}
                  </dt>
                  <dd className="text-xs font-semibold leading-snug text-[var(--color-text-primary)]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
