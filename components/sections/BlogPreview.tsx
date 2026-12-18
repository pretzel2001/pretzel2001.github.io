import { blog } from "@/.velite";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function formatPostDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "2-digit",
    year: "numeric",
  });
}

export default function BlogPreview() {
  const posts = blog
    .filter((p) => p.isPublished)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <section id="blog" className="scroll-mt-24 py-20 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Writing"
          title="Notes from the build"
          description="Practical write-ups from real problems — SAP integrations, .NET, and developer tooling."
        />
        <Reveal delay={80}>
          <Link
            href="/blog"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--portfolio-purple)] transition-colors hover:text-[var(--portfolio-purple)]/80"
          >
            All posts
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>

      {posts.length === 0 ? (
        <Reveal className="mt-10 rounded-2xl border border-dashed border-[var(--color-border)] p-10 text-center text-sm text-[var(--color-text-muted)]">
          Posts coming soon.
        </Reveal>
      ) : (
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {posts.map((post, index) => (
            <Reveal key={post.slug} delay={index * 90} className="h-full">
              <Link
                href={post.permalink}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--portfolio-purple)]/40 hover:shadow-[0_24px_50px_-30px_var(--portfolio-purple)]"
              >
                {post.cover ? (
                  <div className="relative aspect-[16/9] overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-bg)]">
                    <Image
                      src={post.cover.src}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 360px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </div>
                ) : (
                  <div className="relative flex aspect-[16/9] items-center justify-center border-b border-[var(--color-border)] bg-gradient-to-br from-purple-500/10 to-blue-500/10">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--portfolio-purple)]">
                      {post.tags?.[0] ?? "Writing"}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-2.5 flex flex-wrap items-center gap-2">
                    {post.tags?.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--color-text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-base font-bold leading-snug text-[var(--color-text-primary)] transition-colors group-hover:text-[var(--portfolio-purple)]">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {post.description}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-2 pt-5">
                    <span className="flex items-center gap-2 text-[11px] text-[var(--color-text-muted)]">
                      <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {post.readingTime ?? 5} min read
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[var(--color-text-muted)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--portfolio-purple)]"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
