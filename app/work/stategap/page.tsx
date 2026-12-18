import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { Mermaid } from "@/components/mermaid";
import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/shared/SectionHeading";

export const metadata: Metadata = {
  title: "StateGap — Docker Compose drift detector",
  description:
    "Case study: a read-only Rust CLI that catches Docker Compose drift by comparing declared configs against the live container filesystem and printing the exact fix.",
  alternates: { canonical: "/work/stategap" },
  openGraph: {
    title: "StateGap — Docker Compose drift detector",
    description:
      "A read-only Rust CLI that compares declared Compose configs against live container filesystems and prints the exact --force-recreate command to fix drift.",
    url: "/work/stategap",
    type: "article",
  },
};

const principles = [
  {
    title: "Read-only by design",
    body: "StateGap never modifies, restarts, or executes into containers. It observes, compares, and reports the fix — the operator stays in control.",
  },
  {
    title: "Works on distroless & scratch",
    body: "No shell inside the container is required. Live files are read through the Docker Engine archive API (bollard), so minimal images are first-class citizens.",
  },
  {
    title: "Zero raw-content leakage",
    body: "Content is compared as SHA-256 digests. The tool can confirm drift without printing secrets; raw diffs are only revealed when you explicitly pass --diff.",
  },
  {
    title: "CI-ready by default",
    body: "Structured --json output, --watch polling, and predictable exit codes make it easy to drop into pipelines and scripts.",
  },
];

const flowSteps = [
  {
    step: "01",
    title: "Read the declared state",
    body: "Parse Docker Compose config declarations — both bind-mounted file: configs and inline content: blocks.",
  },
  {
    step: "02",
    title: "Read the live state",
    body: "Fetch the running container's filesystem through the Docker Engine archive API — read-only, no exec, no shell, works on scratch images.",
  },
  {
    step: "03",
    title: "Compare digests",
    body: "Hash both sides with SHA-256 and report which services are in sync and which have drifted.",
  },
  {
    step: "04",
    title: "Print the exact fix",
    body: "Emit the precise docker compose --force-recreate command targeting the drifted services, or a machine-readable report with --json.",
  },
];

export default function StateGapCaseStudy() {
  return (
    <main className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 opacity-50" />
      </div>

      <div className="shell max-w-5xl py-12 md:py-16">
        <Link
          href="/#projects"
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--portfolio-purple)]"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
          Back to projects
        </Link>

        <header className="mt-10">
          <div className="mb-4 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--portfolio-accent)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--warm-on-accent)]">
              Featured · Systems
            </span>
            <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
              Rust CLI
            </span>
            <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
              Personal project
            </span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-[var(--color-text-primary)] md:text-5xl">
            StateGap
          </h1>
          <p className="mt-2 text-lg font-semibold text-[var(--color-text-secondary)]">
            Catching Docker Compose drift before it reaches production.
          </p>
          <p className="mt-5 max-w-3xl text-[15px] leading-7 text-[var(--color-text-secondary)]">
            Docker Compose can report a container as &ldquo;up-to-date&rdquo; while it still
            serves stale config bytes. StateGap compares your declared{" "}
            <code className="rounded bg-[var(--color-surface)] px-1 py-0.5 font-mono text-[0.85em] text-[var(--color-text-primary)]">file:</code> and
            inline{" "}
            <code className="rounded bg-[var(--color-surface)] px-1 py-0.5 font-mono text-[0.85em] text-[var(--color-text-primary)]">content:</code>{" "}
            configs against the live container filesystem and prints the exact{" "}
            <code className="rounded bg-[var(--color-surface)] px-1 py-0.5 font-mono text-[0.85em] text-[var(--color-text-primary)]">--force-recreate</code>{" "}
            command needed to fix the drift.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="https://github.com/pretzel2001/StateGap"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--portfolio-accent)] px-4 py-2.5 text-xs font-bold text-[var(--warm-on-accent)] shadow-[3px_3px_0_0_var(--warm-ink-shadow)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-95"
            >
              <FaGithub size={15} />
              View source on GitHub
            </a>
            <a
              href="https://github.com/pretzel2001/StateGap"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--color-text-primary)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--portfolio-purple)]/50"
            >
              <Download className="h-3.5 w-3.5" />
              Install from GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <dl className="mt-9 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-border)] sm:grid-cols-4">
            {[
              ["Language", "Rust"],
              ["Docker access", "Engine API (bollard)"],
              ["Comparison", "SHA-256 digests"],
              ["Modes", "--json · --diff · --watch"],
            ].map(([label, value]) => (
              <div key={label} className="bg-[var(--color-bg)] px-4 py-3.5">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                  {label}
                </dt>
                <dd className="mt-1 text-xs font-bold text-[var(--color-text-primary)]">{value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <section className="mt-16">
          <SectionHeading
            eyebrow="The problem"
            title="“Up-to-date” isn't the same as “up-to-date”"
            description="Compose decides whether a container needs recreating from its own view of config. Change a mounted config file, keep the declaration the same, and the container keeps serving old bytes — silently."
          />
        </section>

        <section className="mt-14">
          <SectionHeading
            eyebrow="Architecture"
            title="How StateGap works"
            description="One read-only pass from declaration to live container, then a digest comparison and an actionable report."
          />
          <Reveal delay={80}>
            <div className="mt-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-7">
              <Mermaid
                chart={`flowchart LR
    A["Compose declarations<br/>file: and content:"] --> C["StateGap<br/>Rust CLI"]
    B["Running container<br/>live filesystem"] --> C
    C --> D["Docker Engine API<br/>archive endpoint (bollard)"]
    C --> E["SHA-256 digest<br/>comparison"]
    E --> F["Report: in sync / drift"]
    F --> G["Exact --force-recreate command"]
    F --> H["--json for CI"]
    F --> I["--diff reveals content changes"]`}
              />
            </div>
          </Reveal>
        </section>

        <section className="mt-14">
          <SectionHeading eyebrow="Flow" title="Four steps, zero side effects" />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2">
            {flowSteps.map((item, index) => (
              <Reveal key={item.step} delay={index * 70} as="li">
                <div className="h-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
                  <span className="font-mono text-[11px] font-bold tracking-widest text-[var(--portfolio-purple)]">
                    {item.step}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-[var(--color-text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </section>

        <section className="mt-14">
          <SectionHeading
            eyebrow="Design principles"
            title="Constraints that shaped the tool"
            description="A diagnostic tool should be boring, safe, and easy to automate."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {principles.map((item, index) => (
              <Reveal key={item.title} delay={index * 70}>
                <div className="h-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
                  <h3 className="text-sm font-bold text-[var(--color-text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <SectionHeading eyebrow="Output" title="What it gives you back" />
          <Reveal delay={80}>
            <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--boot-border)] bg-[var(--boot-surface)] shadow-xl">
              <div className="flex items-center gap-1.5 border-b border-[var(--boot-border)] bg-[#241f1a] px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-2 font-mono text-[11px] text-[var(--boot-text-muted)]">
                  illustrative output
                </span>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-[12px] leading-6 text-[var(--boot-text)]">
{`$ stategap check
✓ api       in sync
✗ worker    drift detected  (digest mismatch: inline content)
  ↳ fix: docker compose up -d --force-recreate worker

$ stategap check --json
{ "services": [ { "service": "worker", "status": "drift" } ] }`}
              </pre>
            </div>
          </Reveal>
          <p className="mt-3 text-xs text-[var(--color-text-muted)]">
            Output shown for illustration. Exact flags and formatting live in the repository.
          </p>
        </section>

        <section className="mt-14 rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-7 sm:p-9">
          <h2 className="text-xl font-extrabold tracking-tight text-[var(--color-text-primary)]">
            What I took away
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--color-text-secondary)]">
            StateGap was my first Rust project and a deliberate exercise in systems thinking:
            talking to the Docker Engine API without shells, treating container contents as
            untrusted bytes, and designing a CLI that is safe to run from CI. It is also the
            project that best shows how I approach unfamiliar problems — read the primitives,
            pick strict constraints, and ship something small and predictable.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--portfolio-accent)] px-4 py-2.5 text-xs font-bold text-[var(--warm-on-accent)] shadow-[3px_3px_0_0_var(--warm-ink-shadow)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-95"
            >
              Talk to me about it
            </Link>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--color-border)] px-4 py-2.5 text-xs font-semibold text-[var(--color-text-primary)] transition-colors hover:border-[var(--portfolio-purple)]/50"
            >
              More projects
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
