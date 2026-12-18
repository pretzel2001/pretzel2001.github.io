import { blog } from "@/.velite";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Clock } from "lucide-react";
import * as runtime from "react/jsx-runtime";
import { Mermaid } from "@/components/mermaid";
import { PostSidebar } from "@/components/post-sidebar";
import { BackToBlog } from "@/components/back-to-blog";
import { profile, SITE_URL } from "@/components/constants/data";

function getMDXComponent(code: string) {
  const fn = new Function(String(code));
  return fn({ ...runtime }).default;
}

export function generateStaticParams() {
  return blog.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blog.find((p) => p.slug === slug);
  if (!post) return {};

  const imageUrl = post.cover ? `${SITE_URL}${post.cover.src}` : `${SITE_URL}/og.png`;

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: post.permalink },
    authors: [{ name: profile.name }],
    openGraph: {
      title: post.title,
      description: post.description,
      url: `${SITE_URL}${post.permalink}`,
      type: "article",
      publishedTime: post.date,
      authors: [profile.name],
      tags: post.tags,
      images: post.cover
        ? [
            {
              url: imageUrl,
              width: post.cover.width,
              height: post.cover.height,
            },
          ]
        : [{ url: imageUrl, width: 1200, height: 630, alt: profile.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [imageUrl],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blog.find((p) => p.slug === slug);
  if (!post) return notFound();

  const mdxComponent = getMDXComponent(post.content);

  return (
    <main className="shell max-w-6xl py-14 md:py-20">
      <BackToBlog />

      <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_250px]">
        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap gap-1.5">
            {post.tags?.slice(0, 5).map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--color-text-secondary)]"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[var(--color-text-primary)] md:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 flex flex-wrap items-center gap-2.5 text-sm text-[var(--color-text-muted)]">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-US", {
                month: "long",
                day: "2-digit",
                year: "numeric",
              })}
            </time>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {post.readingTime ?? 5} min read
            </span>
            <span aria-hidden="true">·</span>
            <span>{profile.name}</span>
          </p>

          <article className="prose prose-stone dark:prose-invert mt-10 max-w-none prose-headings:scroll-mt-24 prose-headings:font-bold prose-a:text-[var(--portfolio-purple)] prose-code:before:content-none prose-code:after:content-none prose-pre:border prose-pre:border-[var(--color-border)]">
            {mdxComponent({ components: { Mermaid } })}
          </article>

          <div className="mt-12 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
            <p className="text-sm font-bold text-[var(--color-text-primary)]">
              Working on something similar?
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              I write about the integrations and tools I actually ship. If you
              want to compare notes or talk about a role, my inbox is open.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={`mailto:${profile.email}`}
                className="rounded-lg bg-[var(--portfolio-accent)] px-4 py-2 text-xs font-bold text-[var(--warm-on-accent)] shadow-[3px_3px_0_0_var(--warm-ink-shadow)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-95"
              >
                Email me
              </a>
              <Link
                href="/#contact"
                className="rounded-lg border border-[var(--color-border)] px-4 py-2 text-xs font-semibold text-[var(--color-text-primary)] transition-colors hover:border-[var(--portfolio-purple)]/50"
              >
                Contact page
              </Link>
            </div>
          </div>
        </div>

        <PostSidebar items={post.toc} tags={post.tags} />
      </div>
    </main>
  );
}
