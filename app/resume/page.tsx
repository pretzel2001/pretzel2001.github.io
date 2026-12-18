import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, Printer } from "lucide-react";
import { experience, profile, skillGroups } from "@/components/constants/data";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${profile.name} — ${profile.role}. Download the PDF or read the ATS-friendly version.`,
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-12 md:py-16">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--portfolio-purple)]"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
          Back to portfolio
        </Link>
        <div className="flex gap-2">
          <a
            href={profile.resumeUrl}
            download={profile.resumeFileName}
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 px-3.5 py-2 text-xs font-bold text-white shadow-lg shadow-purple-500/20"
          >
            <Download className="h-3.5 w-3.5" />
            Download PDF
          </a>
        </div>
      </div>

      <article className="print-sheet rounded-2xl border border-[var(--color-border)] bg-white p-7 text-slate-900 shadow-xl sm:p-10 print:border-0 print:p-0 print:shadow-none">
        <header className="border-b-2 border-slate-900 pb-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                {profile.name}
              </h1>
              <p className="mt-1 text-base font-semibold text-purple-700">
                {profile.role}
              </p>
            </div>
            <p className="no-print hidden items-center gap-1.5 text-xs text-slate-500 sm:flex">
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Use your browser&apos;s print dialog to save a PDF
            </p>
          </div>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
            <a href={`mailto:${profile.email}`} className="underline decoration-slate-300 underline-offset-2">
              {profile.email}
            </a>
            <span>{profile.location} · {profile.timezone}</span>
            <a href={profile.linkedin} className="underline decoration-slate-300 underline-offset-2">
              linkedin.com/in/anannyapreeta
            </a>
            <a href={profile.github} className="underline decoration-slate-300 underline-offset-2">
              github.com/pretzel2001
            </a>
          </p>
        </header>

        <section className="mt-6">
          <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-purple-700">
            Summary
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            {profile.shortBio} Comfortable owning features end to end: SQL Server data models,
            ASP.NET Core APIs, SAP integrations, and the React interfaces on top. Available for
            full-stack roles — remote-friendly, based in Dhaka (UTC+6).
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-purple-700">
            Experience
          </h2>
          <div className="mt-3 space-y-5">
            {experience.map((role) => (
              <div key={role.company}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-sm font-bold text-slate-900">
                    {role.title} <span className="font-medium text-slate-600">· {role.company}</span>
                  </h3>
                  <span className="font-mono text-[11px] text-slate-500">{role.period}</span>
                </div>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
                  {role.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <p className="mt-2 font-mono text-[11px] text-slate-500">
                  {role.tags.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-purple-700">
            Skills
          </h2>
          <dl className="mt-3 space-y-2 text-sm">
            {skillGroups
              .filter((group) => group.title !== "Currently Leveling Up")
              .map((group) => (
                <div key={group.title} className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                  <dt className="w-44 shrink-0 font-bold text-slate-900">{group.title}</dt>
                  <dd className="text-slate-700">{group.items.join(", ")}</dd>
                </div>
              ))}
          </dl>
        </section>

        <section className="mt-6">
          <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-purple-700">
            Selected Projects
          </h2>
          <div className="mt-3 space-y-3 text-sm">
            <div>
              <h3 className="font-bold text-slate-900">
                StateGap — Docker Compose drift detector (Rust CLI)
              </h3>
              <p className="mt-1 leading-relaxed text-slate-700">
                Built a read-only Rust CLI that compares declared Compose configs against the live
                container filesystem via the Docker Engine API and prints the exact{" "}
                <code className="rounded bg-slate-100 px-1 text-[0.85em]">--force-recreate</code>{" "}
                command needed to fix drift. Works on distroless and scratch images; supports{" "}
                <code className="rounded bg-slate-100 px-1 text-[0.85em]">--diff</code>,{" "}
                <code className="rounded bg-slate-100 px-1 text-[0.85em]">--json</code> and{" "}
                <code className="rounded bg-slate-100 px-1 text-[0.85em]">--watch</code>.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Enterprise work at Berger Paints Bangladesh</h3>
              <p className="mt-1 leading-relaxed text-slate-700">
                Dealer Intelligence Dashboard (500+ dealers, reporting from 2 days to under 30
                minutes), R&amp;D Process Log Automation (10+ hrs/week reclaimed), and Vendor
                Enlistment System (~60% procurement efficiency gain, ASP.NET Core + SharePoint).
              </p>
            </div>
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-purple-700">
            Education
          </h2>
          <div className="mt-2 space-y-1 text-sm text-slate-700">
            <p className="font-bold text-slate-900">
              BSc in Computer Science &amp; Engineering — Independent University, Bangladesh
            </p>
            <p className="text-slate-600">2020 – 2024 · CGPA 3.46</p>
            <p className="font-bold text-slate-900">A Levels &amp; O Levels — Academia</p>
            <p className="text-slate-600">2019 · 2017</p>
          </div>
        </section>
      </article>

      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: #fff !important; }
          .print-sheet { box-shadow: none !important; border: none !important; }
          @page { margin: 1.4cm; }
        }
      `}</style>
    </main>
  );
}
