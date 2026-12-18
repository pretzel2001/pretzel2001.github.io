import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { blog } from "@/.velite";
import BlogList, { type BlogCardPost } from "@/components/blog/BlogList";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Practical write-ups from real engineering work — SAP OData, .NET, React and developer tooling by Anannya Preeta.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts: BlogCardPost[] = blog
    .filter((post) => post.isPublished)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .map((post) => ({
      slug: post.slug,
      title: post.title,
      description: post.description,
      date: post.date,
      tags: post.tags,
      readingTime: post.readingTime,
      permalink: post.permalink,
      cover: post.cover ? { src: post.cover.src } : undefined,
    }));

  return (
    <main className="shell max-w-5xl py-16 md:py-24">
      <Link
        href="/"
        className="group inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--portfolio-purple)]"
      >
        <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
        Back to portfolio
      </Link>

      <header className="mt-8">
        <span className="eyebrow">
          <span className="eyebrow-line" aria-hidden="true" />
          Writing
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-[var(--color-text-primary)] md:text-4xl">
          Notes from the build
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--color-text-secondary)]">
          Practical write-ups from real problems — SAP integrations, .NET, and
          developer tooling. No fluff, just the steps that worked.
        </p>
      </header>

      <BlogList posts={posts} />
    </main>
  );
}
