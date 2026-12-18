import Link from "next/link";
import Image from "next/image";
import { Terminal } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { LAST_UPDATED, navItems, profile } from "@/components/constants/data";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] py-10">
      <div className="shell flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3">
          <Image
            src="/preetafavicon.svg"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 dark:invert"
          />
          <div>
            <p className="text-sm font-bold text-[var(--color-text-primary)]">
              {profile.name}
            </p>
            <p className="text-xs text-[var(--color-text-muted)]">
              {profile.role}
            </p>
          </div>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-2">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--portfolio-purple)]"
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/resume"
            className="text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--portfolio-purple)]"
          >
            Resume
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-[var(--color-text-secondary)] transition-colors hover:text-[var(--portfolio-purple)]"
          >
            <FaGithub size={17} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-[var(--color-text-secondary)] transition-colors hover:text-[var(--portfolio-purple)]"
          >
            <FaLinkedin size={17} />
          </a>
          <Link
            href="/?view=dev"
            aria-label="Open Dev Mode desktop"
            className="text-[var(--color-text-secondary)] transition-colors hover:text-[var(--warm-ok-strong)]"
          >
            <Terminal size={17} />
          </Link>
        </div>
      </div>

      <div className="shell mt-8 flex flex-col gap-2 border-t border-[var(--color-border)] pt-5 text-[11px] text-[var(--color-text-muted)] sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}. Designed &amp; built with Next.js and
          Tailwind CSS.
        </p>
        <p className="font-mono">Last updated {LAST_UPDATED}</p>
      </div>
    </footer>
  );
}
