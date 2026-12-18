'use client';

function scrollToHeading(url: string) {
  const el = document.querySelector(url);
  if (!el) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
}

export function PostSidebar({
  items,
  tags,
}: {
  items: { title: string; url: string }[];
  tags: string[];
}) {
  return (
    <aside className="hidden lg:block">
      <div className="sticky top-24 space-y-6">
        {items?.length > 0 && (
          <nav className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
              On this page
            </p>
            <ul className="space-y-2">
              {items.map((item) => (
                <li key={item.url}>
                  <a href={item.url} className="block text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--portfolio-purple)]" onClick={(e) => { e.preventDefault(); scrollToHeading(item.url); }}>
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {tags?.length > 0 && (
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
              Keywords
            </p>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span key={tag} className="rounded-full border border-[var(--portfolio-purple)]/20 bg-[var(--portfolio-purple)]/10 px-3 py-1 text-xs text-[var(--portfolio-purple)]">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}