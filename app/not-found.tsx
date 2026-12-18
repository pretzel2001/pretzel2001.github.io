import Link from "next/link";
import { Home, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-16">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
            404 — window not found
          </span>
          <span className="w-10" />
        </div>
        <div className="p-7 sm:p-9">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--portfolio-purple)]">
            error 404
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[var(--color-text-primary)]">
            This window was closed.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
            The page you&apos;re looking for doesn&apos;t exist — or it may have been
            minimized somewhere in the void. Let&apos;s get you back to something real.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--portfolio-accent)] px-4 py-2.5 text-xs font-bold text-[var(--warm-on-accent)] shadow-[3px_3px_0_0_var(--warm-ink-shadow)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-95"
            >
              <Home className="h-3.5 w-3.5" />
              Back to portfolio
            </Link>
            <Link
              href="/?view=dev"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] px-4 py-2.5 text-xs font-semibold text-[var(--color-text-primary)] transition-colors hover:border-[var(--portfolio-purple)]/50"
            >
              <Terminal className="h-3.5 w-3.5" />
              Boot Dev Mode
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
