"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock, Search } from "lucide-react";
import { Reveal } from "@/components/motion";

export interface BlogCardPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  readingTime?: number;
  permalink: string;
  cover?: { src: string };
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "2-digit",
    year: "numeric",
  });
}

export default function BlogList({ posts }: { posts: BlogCardPost[] }) {
  const [tag, setTag] = useState<string>("All");
  const [query, setQuery] = useState("");

  const tags = useMemo(
    () => ["All", ...Array.from(new Set(posts.flatMap((post) => post.tags ?? [])))],
    [posts]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesTag = tag === "All" || post.tags.includes(tag);
      const matchesQuery =
        !q ||
        `${post.title} ${post.description} ${post.tags.join(" ")}`.toLowerCase().includes(q);
      return matchesTag && matchesQuery;
    });
  }, [posts, tag, query]);

  return (
    <div>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by tag">
          {tags.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTag(item)}
              aria-pressed={tag === item}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
                tag === item
                  ? "border-[var(--portfolio-purple)] bg-[var(--portfolio-purple)] text-white"
                  : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:border-[var(--portfolio-purple)]/50 hover:text-[var(--color-text-primary)]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <label className="relative flex items-center">
          <span className="sr-only">Search posts</span>
          <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[var(--color-text-muted)]" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search posts…"
            className="h-9 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] pl-9 pr-3 text-sm text-[var(--color-text-primary)] outline-none transition-colors placeholder:text-[var(--color-text-muted)] focus:border-[var(--portfolio-purple)]/60 sm:w-56"
          />
        </label>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-[var(--color-border)] p-10 text-center text-sm text-[var(--color-text-muted)]">
          No posts match that filter yet.
        </div>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {filtered.map((post, index) => (
            <Reveal key={post.slug} delay={index * 70} className="h-full">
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
                      sizes="(max-width: 768px) 100vw, 520px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                ) : null}
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex flex-wrap gap-1.5">
                    {post.tags.slice(0, 4).map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--color-text-secondary)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-lg font-bold leading-snug text-[var(--color-text-primary)] transition-colors group-hover:text-[var(--portfolio-purple)]">
                    {post.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {post.description}
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-[11px] text-[var(--color-text-muted)]">
                    <span className="flex flex-wrap items-center gap-2">
                      <time dateTime={post.date}>{formatDate(post.date)}</time>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {post.readingTime ?? 5} min read
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--portfolio-purple)]"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
