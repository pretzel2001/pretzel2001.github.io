"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function BackToBlog() {
  return (
    <Link
      href="/blog"
      className="group inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--portfolio-purple)]"
    >
      <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
      Back to blog
    </Link>
  );
}
