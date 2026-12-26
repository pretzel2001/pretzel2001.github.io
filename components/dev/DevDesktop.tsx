"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import {
  Download,
  FileText,
  Loader2,
  Minus,
  Moon,
  Square,
  Sun,
  Terminal,
  X,
} from "lucide-react";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import BlogPreview from "@/components/sections/BlogPreview";
import Contact from "@/components/sections/Contact";
import { experience, profile } from "@/components/constants/data";

const folderData = [
  { name: "About Me", slug: "about-me", lightBg: "bg-[#E9A23B]", darkBg: "dark:bg-[#8A5A12]", component: <About /> },
  { name: "Work Experience", slug: "work-experience", lightBg: "bg-[#D98B2B]", darkBg: "dark:bg-[#6F4510]", component: <Experience /> },
  { name: "Education", slug: "education", lightBg: "bg-[#C97B2E]", darkBg: "dark:bg-[#5C3A12]", component: <Education /> },
  { name: "Skills", slug: "skills", lightBg: "bg-[#B8863B]", darkBg: "dark:bg-[#4F3517]", component: <Skills /> },
  { name: "Projects", slug: "projects", lightBg: "bg-[#A67C52]", darkBg: "dark:bg-[#3F3024]", component: <Projects /> },
  { name: "Blogs", slug: "blogs", lightBg: "bg-[#D4A373]", darkBg: "dark:bg-[#5A4330]", component: <BlogPreview /> },
  { name: "Contact Me", slug: "contact-me", lightBg: "bg-[#8A5A12]", darkBg: "dark:bg-[#3A2A18]", component: <Contact /> },
];

const COMMANDS = [
  "help",
  "ls",
  "open",
  "cd",
  "resume",
  "whoami",
  "skills",
  "experience",
  "projects",
  "contact",
  "neofetch",
  "theme",
  "clear",
  "exit",
  "sudo hire-me",
];

type WindowAnimState =
  | "opening"
  | "open"
  | "minimizing"
  | "restoring"
  | "maximizing"
  | "unmaximizing"
  | "closing";

interface WindowInstance {
  id: string;
  name: string;
  slug?: string;
  isLoading?: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  x: number;
  y: number;
  isTerminal: boolean;
  isResume?: boolean;
  component?: React.ReactNode;
  animState: WindowAnimState;
}

interface TerminalLine {
  text: string;
  type: "input" | "output" | "error" | "welcome";
}

const ANIM_DURATION = {
  open: 280,
  close: 220,
  minimize: 200,
  restore: 240,
  maximize: 260,
  unmaximize: 260,
};

const WELCOME_LINES: TerminalLine[] = [
  { text: "preeta.os shell v2.0 — welcome", type: "welcome" },
  {
    text: "Hello, I'm Anannya Preeta. Type 'help' for commands, 'ls' for folders, or 'sudo hire-me'.",
    type: "welcome",
  },
];

const CONFETTI_COLORS = ["#F2A93B", "#4FD1B5", "#E07A5F", "#F3E9D2", "#C97B2E", "#F4C95D"];

const CONFETTI_PIECES = Array.from({ length: 32 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  delay: Math.random() * 0.35,
  duration: 1.8 + Math.random() * 1.2,
  x: `${(Math.random() - 0.5) * 420}px`,
  rot: `${(Math.random() > 0.5 ? 1 : -1) * (360 + Math.random() * 540)}deg`,
  color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
  size: 6 + Math.random() * 6,
}));

function WelcomeCard({
  onOpenFolder,
  onOpenTerminal,
  onOpenResume,
  onClassic,
  greetingText,
}: {
  onOpenFolder: (slug: string) => void;
  onOpenTerminal: () => void;
  onOpenResume: () => void;
  onClassic: () => void;
  greetingText: string;
}) {
  return (
    <div className="relative flex h-full w-full items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[0_24px_60px_-30px_rgba(0,0,0,0.5)]">
        <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
            welcome — preeta.os
          </span>
          <span className="w-10" />
        </div>

        <div className="p-6 sm:p-7">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--portfolio-purple)]">
            {greetingText}
            <span className="ml-0.5 inline-block h-3 w-[2px] animate-pulse bg-[var(--portfolio-accent)] align-middle" />
          </p>
          <h2 className="font-sans text-2xl font-extrabold tracking-tight text-[var(--color-text-primary)] sm:text-[1.7rem]">
            {profile.name}
          </h2>
          <p className="mt-1 font-sans text-sm font-semibold text-[var(--portfolio-purple)]">
            {profile.role}
          </p>
          <p className="mt-3 font-sans text-[13px] leading-relaxed text-[var(--color-text-secondary)]">
            {profile.shortBio}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {[profile.availability, profile.location, profile.timezone].map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-2.5 py-0.5 font-sans text-[11px] font-medium text-[var(--color-text-secondary)]"
              >
                {chip}
              </span>
            ))}
          </div>

          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onOpenFolder("projects")}
              className="rounded-xl bg-[var(--portfolio-accent)] px-4 py-2.5 font-sans text-xs font-bold text-[var(--warm-on-accent)] shadow-[3px_3px_0_0_var(--warm-ink-shadow)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-95"
            >
              View my work
            </button>
            <button
              type="button"
              onClick={onOpenResume}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 font-sans text-xs font-semibold text-[var(--color-text-primary)] transition-colors hover:border-[var(--portfolio-purple)]/50 hover:text-[var(--portfolio-purple)]"
            >
              Open resume
            </button>
            <button
              type="button"
              onClick={onOpenTerminal}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 font-sans text-xs font-semibold text-[var(--color-text-primary)] transition-colors hover:border-[var(--portfolio-purple)]/50 hover:text-[var(--portfolio-purple)]"
            >
              Launch terminal
            </button>
            <button
              type="button"
              onClick={onClassic}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 font-sans text-xs font-semibold text-[var(--color-text-primary)] transition-colors hover:border-[var(--portfolio-purple)]/50 hover:text-[var(--portfolio-purple)]"
            >
              Classic view
            </button>
          </div>

          <p className="mt-4 text-center font-mono text-[11px] text-[var(--color-text-muted)]">
            Drag windows around · try the terminal · <kbd className="rounded border border-[var(--color-border)] px-1">sudo hire-me</kbd>
          </p>
        </div>
      </div>
    </div>
  );
}

function detectClientPlatform(): { os: string; browser: string } {
  if (typeof navigator === "undefined") {
    return { os: "Unknown OS", browser: "Unknown Browser" };
  }
  const ua = navigator.userAgent;
  let os = "Unknown OS";
  if (/Windows NT/i.test(ua)) os = "Windows";
  else if (/Mac OS X/i.test(ua) && !/iPhone|iPad/i.test(ua)) os = "macOS";
  else if (/Android/i.test(ua)) os = "Android";
  else if (/iPhone|iPad|iPod/i.test(ua)) os = "iOS";
  else if (/Linux/i.test(ua)) os = "Linux";

  let browser = "Browser";
  if (/Edg\//i.test(ua)) browser = "Edge";
  else if (/Chrome\//i.test(ua) && !/Edg\//i.test(ua)) browser = "Chrome";
  else if (/Firefox\//i.test(ua)) browser = "Firefox";
  else if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) browser = "Safari";

  return { os, browser };
}

function formatVisitorWhoami(location?: string): string {
  const { os, browser } = detectClientPlatform();
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const lang = typeof navigator !== "undefined" ? navigator.language : "en";
  const viewport =
    typeof window !== "undefined" ? `${window.innerWidth}×${window.innerHeight}` : "unknown";
  const localTime = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const lines = [
    "guest",
    `Client   : ${browser} on ${os}`,
    `Timezone : ${tz} (${lang}) · ${localTime}`,
    `Viewport : ${viewport}`,
  ];
  if (location) {
    lines.push(`Location : ${location}`);
  }
  return lines.join("\n");
}

export default function DevDesktop({
  setViewMode,
}: {
  setViewMode: (mode: "normal" | "dev") => void;
}) {
  const { theme, setTheme } = useTheme();
  const zCounter = useRef(10);
  const [windows, setWindows] = useState<WindowInstance[]>([]);
  const [terminalInput, setTerminalInput] = useState("");
  const [currentDir, setCurrentDir] = useState("~");
  const [terminalHistory, setTerminalHistory] = useState<TerminalLine[]>(WELCOME_LINES);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [showHint, setShowHint] = useState(true);
  const [confettiKey, setConfettiKey] = useState(0);

  const [greetingText, setGreetingText] = useState("");
  const GREETING_TEXT = "Hey, this is Anannya Preeta";

  const terminalBottomRef = useRef<HTMLDivElement>(null);
  const visitorLocationRef = useRef<string | undefined>(undefined);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 1500);
    fetch("https://ipapi.co/json/", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { city?: string; country_name?: string } | null) => {
        if (!data) return;
        const parts = [data.city, data.country_name].filter(Boolean);
        if (parts.length > 0) {
          visitorLocationRef.current = parts.join(", ");
        }
      })
      .catch(() => {
        // Ignore network/adblocker errors; client info still renders cleanly.
      })
      .finally(() => window.clearTimeout(timer));
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);
  const dragInfo = useRef<{
    id: string;
    startX: number;
    startY: number;
    currentX: number;
    currentY: number;
  } | null>(null);

  const nextZIndex = useCallback(() => {
    zCounter.current += 1;
    return zCounter.current;
  }, []);

  // Typewriter greeting
  const [isDeletingGreeting, setIsDeletingGreeting] = useState(false);
  useEffect(() => {
    const TYPE_SPEED = 75;
    const DELETE_SPEED = 40;
    const PAUSE_AFTER_TYPE = 2200;
    const PAUSE_AFTER_DELETE = 500;
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeletingGreeting && greetingText.length < GREETING_TEXT.length) {
      timeout = setTimeout(() => setGreetingText(GREETING_TEXT.slice(0, greetingText.length + 1)), TYPE_SPEED);
    } else if (!isDeletingGreeting && greetingText.length === GREETING_TEXT.length) {
      timeout = setTimeout(() => setIsDeletingGreeting(true), PAUSE_AFTER_TYPE);
    } else if (isDeletingGreeting && greetingText.length > 0) {
      timeout = setTimeout(() => setGreetingText(GREETING_TEXT.slice(0, greetingText.length - 1)), DELETE_SPEED);
    } else if (isDeletingGreeting && greetingText.length === 0) {
      timeout = setTimeout(() => setIsDeletingGreeting(false), PAUSE_AFTER_DELETE);
    }
    return () => clearTimeout(timeout);
  }, [greetingText, isDeletingGreeting, GREETING_TEXT]);

  const isAnyWindowMaximized = windows.some((w) => w.isMaximized && !w.isMinimized);
  const isDarkMode = theme === "dark";

  useEffect(() => {
    terminalBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [terminalHistory]);

  // Global drag listeners
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (!dragInfo.current) return;
      const { id, startX, startY, currentX, currentY } = dragInfo.current;
      const deltaX = e.clientX - startX;
      const deltaY = e.clientY - startY;
      setWindows((prev) =>
        prev.map((w) =>
          w.id === id && !w.isMaximized
            ? { ...w, x: Math.min(Math.max(currentX + deltaX, -200), window.innerWidth - 120), y: Math.min(Math.max(currentY + deltaY, 0), window.innerHeight - 80) }
            : w
        )
      );
    };
    const handleGlobalMouseUp = () => {
      dragInfo.current = null;
    };
    window.addEventListener("mousemove", handleGlobalMouseMove);
    window.addEventListener("mouseup", handleGlobalMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleGlobalMouseMove);
      window.removeEventListener("mouseup", handleGlobalMouseUp);
    };
  }, []);

  const animateThen = useCallback(
    (
      id: string,
      animState: WindowAnimState,
      duration: number,
      applyFn: (w: WindowInstance) => Partial<WindowInstance>
    ) => {
      setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, animState } : w)));
      setTimeout(() => {
        setWindows((prev) =>
          prev.map((w) => (w.id === id ? { ...w, ...applyFn(w), animState: "open" } : w))
        );
      }, duration);
    },
    []
  );

  const focusWindow = useCallback(
    (id: string) => {
      const nextZ = nextZIndex();
      setWindows((prevWindows) =>
        prevWindows.map((w) => (w.id === id ? { ...w, zIndex: nextZ } : w))
      );
    },
    [nextZIndex]
  );

  const handleOpenTerminal = useCallback(() => {
    const exists = windows.find((w) => w.id === "terminal");
    const nextZ = nextZIndex();
    if (exists) {
      if (exists.isMinimized) {
        animateThen("terminal", "restoring", ANIM_DURATION.restore, () => ({
          isMinimized: false,
          zIndex: nextZ,
        }));
      } else {
        setWindows((prevWindows) =>
          prevWindows.map((w) => (w.id === "terminal" ? { ...w, zIndex: nextZ } : w))
        );
      }
    } else {
      const defaultX = typeof window !== "undefined" ? Math.max(window.innerWidth * 0.5 - 320, 120) : 120;
      const defaultY = typeof window !== "undefined" ? Math.max(window.innerHeight * 0.5 - 190, 80) : 80;
      const newTerminal: WindowInstance = {
        id: "terminal",
        name: "Terminal Shell",
        isMinimized: false,
        isMaximized: false,
        zIndex: nextZ,
        x: defaultX,
        y: defaultY,
        isTerminal: true,
        animState: "opening",
      };
      setWindows((prevWindows) => [...prevWindows, newTerminal]);
      setTimeout(() => {
        setWindows((prevWindows) =>
          prevWindows.map((w) => (w.id === "terminal" ? { ...w, animState: "open" } : w))
        );
      }, ANIM_DURATION.open);
    }
    setShowHint(false);
  }, [windows, animateThen, nextZIndex]);

  const handleOpenResume = useCallback(() => {
    const exists = windows.find((w) => w.id === "resume");
    const nextZ = nextZIndex();
    if (exists) {
      if (exists.isMinimized) {
        animateThen("resume", "restoring", ANIM_DURATION.restore, () => ({
          isMinimized: false,
          zIndex: nextZ,
        }));
      } else {
        setWindows((prevWindows) =>
          prevWindows.map((w) => (w.id === "resume" ? { ...w, zIndex: nextZ } : w))
        );
      }
    } else {
      const defaultX = typeof window !== "undefined" ? Math.max(window.innerWidth * 0.5 - 370, 80) : 140;
      const defaultY = typeof window !== "undefined" ? Math.max(window.innerHeight * 0.1, 60) : 90;
      const newResumeWindow: WindowInstance = {
        id: "resume",
        name: "Resume.pdf",
        isMinimized: false,
        isMaximized: false,
        zIndex: nextZ,
        x: defaultX,
        y: defaultY,
        isTerminal: false,
        isResume: true,
        animState: "opening",
      };
      setWindows((prevWindows) => [...prevWindows, newResumeWindow]);
      setTimeout(() => {
        setWindows((prevWindows) =>
          prevWindows.map((w) => (w.id === "resume" ? { ...w, animState: "open" } : w))
        );
      }, ANIM_DURATION.open);
    }
    setShowHint(false);
  }, [windows, animateThen, nextZIndex]);

  const triggerOpenWindow = useCallback(
    (slug: string): string | null => {
      const normalized = slug.toLowerCase();
      const folder = folderData.find(
        (f) => f.slug === normalized || f.name.toLowerCase() === normalized || f.slug.replace("-", "") === normalized
      );
      if (!folder) return null;

      const exists = windows.find((w) => w.id === folder.name);
      const nextZ = nextZIndex();
      if (exists) {
        if (exists.isMinimized) {
          animateThen(folder.name, "restoring", ANIM_DURATION.restore, () => ({
            isMinimized: false,
            zIndex: nextZ,
          }));
        } else {
          setWindows((prevWindows) =>
            prevWindows.map((w) => (w.id === folder.name ? { ...w, zIndex: nextZ } : w))
          );
        }
      } else {
        const indexOffset = windows.filter((w) => !w.isTerminal && w.id !== "resume").length;
        const defaultX = typeof window !== "undefined" ? Math.min(Math.max(window.innerWidth * 0.2 + indexOffset * 34, 40), Math.max(window.innerWidth - 900, 40)) : 120;
        const defaultY = typeof window !== "undefined" ? Math.max(window.innerHeight * 0.12 + indexOffset * 26, 60) : 100;
        const newWindow: WindowInstance = {
          id: folder.name,
          name: folder.name,
          slug: folder.slug,
          isLoading: true,
          isMinimized: false,
          isMaximized: false,
          zIndex: nextZ,
          x: defaultX,
          y: defaultY,
          isTerminal: false,
          component: folder.component,
          animState: "opening",
        };
        setWindows((prevWindows) => [...prevWindows, newWindow]);
        setTimeout(() => {
          setWindows((prevWindows) =>
            prevWindows.map((w) => (w.id === folder.name ? { ...w, animState: "open" } : w))
          );
        }, ANIM_DURATION.open);
        setTimeout(() => {
          setWindows((prevWindows) =>
            prevWindows.map((w) => (w.id === folder.name ? { ...w, isLoading: false } : w))
          );
        }, 700);
      }
      setShowHint(false);
      return folder.slug;
    },
    [windows, animateThen, nextZIndex]
  );

  const pushLines = (lines: TerminalLine[]) => {
    setTerminalHistory((prev) => [...prev, ...lines]);
  };

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCmd = terminalInput.trim();
    if (!cleanCmd) return;

    const newLines: TerminalLine[] = [{ text: `guest@preeta.dev:${currentDir}$ ${cleanCmd}`, type: "input" }];
    const args = cleanCmd.split(/\s+/);
    const primaryCmd = args[0].toLowerCase();
    const rest = args.slice(1).join(" ");
    const secondaryTarget = args[1];

    if (primaryCmd === "sudo" && rest.toLowerCase().replace(/\s+/g, "-") === "hire-me") {
      newLines.push({ text: "Permission granted. Opening contact channels…", type: "output" });
      newLines.push({ text: "Tip: my inbox is the fastest way to reach me → " + profile.email, type: "output" });
      setConfettiKey((k) => k + 1);
      window.setTimeout(() => {
        triggerOpenWindow("contact-me");
        window.setTimeout(() => {
          document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 400);
      }, 200);
      setTerminalHistory((prev) => [...prev, ...newLines]);
      setTerminalInput("");
      setCmdHistory((prev) => [cleanCmd, ...prev]);
      setHistoryIndex(-1);
      setShowHint(false);
      return;
    }

    switch (primaryCmd) {
      case "help":
        newLines.push({
          text: [
            "Available commands:",
            "  ls                     list folders",
            "  open <folder>          open a window (e.g. open projects)",
            "  cd <folder>            same as open",
            "  resume                 open Resume.pdf",
            "  whoami                 current visitor session",
            "  skills                 tech I work with",
            "  experience             work history",
            "  projects               selected work",
            "  contact                how to reach me",
            "  neofetch               system info",
            "  theme                  toggle dark / light",
            "  clear                  clear the terminal",
            "  exit                   return to Classic view",
          ].join("\n"),
          type: "output",
        });
        break;
      case "ls":
        newLines.push({ text: folderData.map((f) => f.slug).join("  "), type: "output" });
        break;
      case "clear":
        setTerminalHistory([]);
        setTerminalInput("");
        return;
      case "exit":
        pushLines([...newLines, { text: "Switching to Classic view…", type: "output" }]);
        setTerminalInput("");
        setCmdHistory((prev) => [cleanCmd, ...prev]);
        setHistoryIndex(-1);
        window.setTimeout(() => setViewMode("normal"), 300);
        return;
      case "resume":
        handleOpenResume();
        newLines.push({ text: "Opening Resume.pdf …", type: "output" });
        break;
      case "whoami":
        newLines.push({
          text: formatVisitorWhoami(visitorLocationRef.current),
          type: "output",
        });
        break;
      case "skills":
        newLines.push({
          text: [
            "Backend & Data : C#, .NET / ASP.NET Core, REST APIs, SQL Server, SAP OData",
            "Frontend       : React, TypeScript, Next.js, Tailwind CSS",
            "Design         : Figma, Design Systems, Prototyping, Accessibility",
            "Systems        : Rust, Docker, Linux, Git, CI/CD, CLI design",
          ].join("\n"),
          type: "output",
        });
        break;
      case "experience":
        newLines.push({
          text: experience
            .map((role) => `${role.title} @ ${role.company} (${role.period})`)
            .join("\n"),
          type: "output",
        });
        break;
      case "projects":
        newLines.push({
          text: [
            "Enterprise:",
            "  Dealer Intelligence Dashboard — 500+ dealers, reporting 2 days → <30 min",
            "  R&D Process Log Automation    — 10+ hrs/week reclaimed",
            "  Vendor Enlistment System      — ~60% procurement efficiency gain",
            "Personal:",
            "  StateGap — Rust CLI for Docker Compose drift → /work/stategap",
          ].join("\n"),
          type: "output",
        });
        break;
      case "contact":
        newLines.push({
          text: [
            `Email    : ${profile.email}`,
            `LinkedIn : ${profile.linkedin}`,
            `GitHub   : ${profile.github}`,
            "Or run: sudo hire-me",
          ].join("\n"),
          type: "output",
        });
        break;
      case "neofetch":
        newLines.push({
          text: [
            "       ▄▄▄        guest@preeta.dev",
            "    ▄█████▄       ----------",
            "   ██     ██      OS: Preeta OS 2.0",
            "   ██  ▄  ██      Role: Full-Stack Engineer & Interface Designer",
            "   ██     ██      Stack: .NET · React · TypeScript · Rust",
            "    ▀█████▀       Shell: preeta-sh 1.2",
          ].join("\n"),
          type: "output",
        });
        break;
      case "theme":
        setTheme(isDarkMode ? "light" : "dark");
        newLines.push({ text: `Theme switched to ${isDarkMode ? "light" : "dark"}.`, type: "output" });
        break;
      case "open":
      case "cd":
        if (!secondaryTarget || secondaryTarget === "~") {
          setCurrentDir("~");
          newLines.push({ text: "Returned to root directory.", type: "output" });
        } else if (secondaryTarget === "..") {
          setCurrentDir("~");
          newLines.push({ text: "Returned to root directory.", type: "output" });
        } else if (secondaryTarget.toLowerCase() === "resume") {
          handleOpenResume();
          newLines.push({ text: "Opening Resume.pdf …", type: "output" });
        } else if (secondaryTarget.toLowerCase() === "terminal") {
          handleOpenTerminal();
        } else {
          const matchedSlug = triggerOpenWindow(secondaryTarget);
          if (matchedSlug) {
            setCurrentDir(`~/${matchedSlug}`);
            newLines.push({ text: `Mapped to ~/${matchedSlug} and opened browser instance.`, type: "output" });
          } else {
            newLines.push({
              text: `bash: ${primaryCmd}: ${secondaryTarget}: No such file or directory.`,
              type: "error",
            });
          }
        }
        break;
      default:
        newLines.push({
          text: `bash: ${primaryCmd}: command not found. Type 'help' to review available system operations.`,
          type: "error",
        });
    }

    setTerminalHistory((prev) => [...prev, ...newLines]);
    setTerminalInput("");
    setCmdHistory((prev) => [cleanCmd, ...prev]);
    setHistoryIndex(-1);
    setShowHint(false);
  };

  const handleTerminalKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIndex = Math.min(historyIndex + 1, cmdHistory.length - 1);
      setHistoryIndex(nextIndex);
      setTerminalInput(cmdHistory[nextIndex]);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setTerminalInput("");
        return;
      }
      const nextIndex = historyIndex - 1;
      setHistoryIndex(nextIndex);
      setTerminalInput(cmdHistory[nextIndex]);
    } else if (event.key === "Tab") {
      event.preventDefault();
      const value = terminalInput;
      const tokens = value.split(/\s+/);
      if (tokens[0] === "open" || tokens[0] === "cd") {
        const partial = (tokens[1] ?? "").toLowerCase();
        const options = folderData.map((f) => f.slug).filter((slug) => slug.startsWith(partial));
        if (options.length === 1) setTerminalInput(`${tokens[0]} ${options[0]}`);
        else if (options.length > 1) pushLines([{ text: options.join("  "), type: "output" }]);
      } else {
        const partial = value.trim().toLowerCase();
        const options = COMMANDS.filter((cmd) => cmd.startsWith(partial));
        if (options.length === 1) setTerminalInput(options[0]);
        else if (options.length > 1) pushLines([{ text: options.join("  "), type: "output" }]);
      }
    }
  };

  const startDragging = (id: string, e: React.MouseEvent, currentX: number, currentY: number) => {
    if ((e.target as HTMLElement).closest("button") || (e.target as HTMLElement).closest("input")) return;
    focusWindow(id);
    dragInfo.current = { id, startX: e.clientX, startY: e.clientY, currentX, currentY };
  };

  const handleCloseWindow = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, animState: "closing" } : w)));
    setTimeout(() => {
      setWindows((prev) => prev.filter((w) => w.id !== id));
      if (id !== "terminal" && id !== "resume" && !id.endsWith("resume")) setCurrentDir("~");
    }, ANIM_DURATION.close);
  };

  const handleMinimizeWindow = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, animState: "minimizing" } : w)));
    setTimeout(() => {
      setWindows((prev) =>
        prev.map((w) =>
          w.id === id ? { ...w, isMinimized: true, isMaximized: false, animState: "open" } : w
        )
      );
    }, ANIM_DURATION.minimize);
  };

  const handleToggleMaximize = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const win = windows.find((w) => w.id === id);
    if (!win) return;
    const nextAnimState: WindowAnimState = win.isMaximized ? "unmaximizing" : "maximizing";
    const dur = win.isMaximized ? ANIM_DURATION.unmaximize : ANIM_DURATION.maximize;
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, animState: nextAnimState } : w)));
    setTimeout(() => {
      setWindows((prev) =>
        prev.map((w) => (w.id === id ? { ...w, isMaximized: !w.isMaximized, animState: "open" } : w))
      );
    }, dur);
  };

  const handleRestoreWindow = (id: string) => {
    const win = windows.find((w) => w.id === id);
    if (!win) return;
    const nextZ = nextZIndex();
    if (win.isMinimized) {
      animateThen(id, "restoring", ANIM_DURATION.restore, () => ({
        isMinimized: false,
        zIndex: nextZ,
      }));
    } else {
      setWindows((prevWindows) =>
        prevWindows.map((w) => (w.id === id ? { ...w, zIndex: nextZ } : w))
      );
    }
  };

  const getAnimClass = (state: WindowAnimState) => {
    switch (state) {
      case "opening":
        return "win-opening";
      case "closing":
        return "win-closing";
      case "minimizing":
        return "win-minimizing";
      case "restoring":
        return "win-restoring";
      case "maximizing":
        return "win-maximizing";
      case "unmaximizing":
        return "win-unmaximizing";
      default:
        return "win-open";
    }
  };

  return (
    <>
      <style jsx global>{`
        @keyframes winOpen {
          0% { opacity: 0; transform: scale(0.88) translateY(12px); }
          60% { opacity: 1; transform: scale(1.015) translateY(-2px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes winClose {
          0% { opacity: 1; transform: scale(1) translateY(0); }
          100% { opacity: 0; transform: scale(0.88) translateY(10px); }
        }
        @keyframes winMinimize {
          0% { opacity: 1; transform: scale(1) translateY(0); }
          100% { opacity: 0; transform: scale(0.7) translateY(60px); }
        }
        @keyframes winRestore {
          0% { opacity: 0; transform: scale(0.7) translateY(60px); }
          60% { opacity: 1; transform: scale(1.02) translateY(-3px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes winMaximize {
          0% { clip-path: inset(2% 4% round 12px); }
          100% { clip-path: inset(0% 0% round 0px); }
        }
        @keyframes winUnmaximize {
          0% { clip-path: inset(0% 0% round 0px); }
          100% { clip-path: inset(2% 4% round 12px); }
        }
        @keyframes desktopIn {
          from { opacity: 0; transform: translateY(8px) scale(0.94); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .win-opening { animation: winOpen ${ANIM_DURATION.open}ms cubic-bezier(0.34, 1.36, 0.64, 1) forwards; }
        .win-closing { animation: winClose ${ANIM_DURATION.close}ms cubic-bezier(0.4, 0, 1, 1) forwards; pointer-events: none; }
        .win-minimizing { animation: winMinimize ${ANIM_DURATION.minimize}ms cubic-bezier(0.4, 0, 0.6, 1) forwards; pointer-events: none; }
        .win-restoring { animation: winRestore ${ANIM_DURATION.restore}ms cubic-bezier(0.34, 1.36, 0.64, 1) forwards; }
        .win-maximizing { animation: winMaximize ${ANIM_DURATION.maximize}ms cubic-bezier(0.4, 0, 0.2, 1) forwards; }
        .win-unmaximizing { animation: winUnmaximize ${ANIM_DURATION.unmaximize}ms cubic-bezier(0.4, 0, 0.2, 1) forwards; }
        .win-open { opacity: 1; }
        .desktop-icon { animation: desktopIn 0.45s cubic-bezier(0.34, 1.36, 0.64, 1) both; }
        .dev-window-content > section { padding-top: 0; padding-bottom: 0; }
        @media (prefers-reduced-motion: reduce) {
          .win-opening, .win-closing, .win-minimizing, .win-restoring,
          .win-maximizing, .win-unmaximizing, .desktop-icon {
            animation: none !important;
            opacity: 1;
          }
        }
      `}</style>

      <section
        aria-label="Interactive developer desktop"
        className="relative h-screen w-full select-none overflow-hidden bg-[var(--color-bg)] transition-colors duration-500"
        style={{ fontFamily: "var(--font-jakarta), system-ui, sans-serif" }}
      >
        {/* Wallpaper */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="bg-grid absolute inset-0 opacity-60" />
        </div>

        {/* Top-right controls */}
        {!isAnyWindowMaximized && (
          <div className="pointer-events-none fixed right-5 top-5 z-[9999] flex items-center gap-2 sm:right-7 sm:top-6">
            <button
              type="button"
              onClick={() => setViewMode("normal")}
              className="pointer-events-auto flex items-center gap-1.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)]/85 px-3 py-2 text-xs font-bold text-[var(--color-text-secondary)] shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--portfolio-purple)]/50 hover:text-[var(--portfolio-purple)]"
            >
              Classic View
            </button>
            <button
              type="button"
              onClick={() => setTheme(isDarkMode ? "light" : "dark")}
              className="pointer-events-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)]/85 p-2.5 text-[var(--color-text-secondary)] shadow-sm backdrop-blur-md transition-all duration-300 hover:scale-105 hover:text-[var(--portfolio-purple)] active:scale-95"
              aria-label={isDarkMode ? "Switch to light theme" : "Switch to dark theme"}
            >
              {isDarkMode ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
          </div>
        )}

        {/* Onboarding hint */}
        {showHint && windows.length === 0 && !isAnyWindowMaximized && (
          <div className="pointer-events-auto absolute left-1/2 top-6 z-30 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-1.5 font-mono text-[11px] text-[var(--color-text-secondary)] shadow-sm backdrop-blur-md sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--warm-ok-strong)]" />
            Tip: click a folder, or open Terminal and type{" "}
            <code className="rounded bg-[var(--color-bg)] px-1">help</code>
            <button
              type="button"
              onClick={() => setShowHint(false)}
              aria-label="Dismiss tip"
              className="ml-1 rounded p-0.5 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        )}

        {/* Sidebar */}
        <div className="absolute inset-y-0 left-0 z-10 flex w-[104px] flex-col items-center gap-4 overflow-y-auto px-2 pb-24 pt-20 no-scrollbar sm:w-[128px] sm:gap-5 sm:pt-24">
          <button
            type="button"
            onClick={handleOpenTerminal}
            className="desktop-icon group flex w-full flex-col items-center text-center"
            style={{ animationDelay: "40ms" }}
          >
            <span className="flex h-[42px] w-[52px] items-center justify-center rounded-lg border border-[var(--warm-ink-border)] bg-[var(--warm-ink-surface)] shadow-md transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:rotate-1">
              <Terminal className="h-5 w-5 text-[var(--warm-accent)]" />
            </span>
            <span className="mt-1.5 text-[11px] font-bold tracking-wide text-[var(--color-text-primary)]">
              Terminal
            </span>
          </button>

          <button
            type="button"
            onClick={handleOpenResume}
            className="desktop-icon group flex w-full flex-col items-center text-center"
            style={{ animationDelay: "100ms" }}
          >
            <span className="relative flex h-[50px] w-[42px] items-center justify-center rounded-sm border border-[#e2d5bf] bg-[#fffdf8] shadow-md transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:rotate-1">
              <span className="absolute right-0 top-0 h-0 w-0 border-l-[10px] border-t-[10px] border-l-transparent border-t-[#e2d5bf]" />
              <FileText className="h-5 w-5 text-[#8a5a12]" />
            </span>
            <span className="mt-1.5 text-[11px] font-bold tracking-wide text-[var(--color-text-primary)]">
              Resume
            </span>
          </button>

          {folderData.map((folder, index) => (
            <button
              key={folder.name}
              type="button"
              onClick={() => {
                triggerOpenWindow(folder.slug);
                setCurrentDir(`~/${folder.slug}`);
              }}
              className="desktop-icon group flex w-full flex-col items-center text-center"
              style={{ animationDelay: `${160 + index * 45}ms` }}
            >
              <span
                className={`relative mt-2 h-[36px] w-[50px] rounded-bl-sm rounded-r-sm shadow-md transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:rotate-1 ${folder.lightBg} ${folder.darkBg}`}
              >
                <span
                  className={`absolute -top-2 left-0 h-2.5 w-6 rounded-t-sm ${folder.lightBg} ${folder.darkBg}`}
                />
              </span>
              <span className="mt-1.5 max-w-[92px] break-words text-[11px] font-medium leading-tight tracking-wide text-[var(--color-text-primary)]">
                {folder.name}
              </span>
            </button>
          ))}
        </div>

        {/* Empty-desktop welcome */}
        {windows.length === 0 && (
          <div className="absolute inset-0 z-[5] pl-[104px] sm:pl-[128px]">
            <WelcomeCard
              onOpenFolder={(slug) => {
                triggerOpenWindow(slug);
                setCurrentDir(`~/${slug}`);
              }}
              onOpenTerminal={handleOpenTerminal}
              onOpenResume={handleOpenResume}
              onClassic={() => setViewMode("normal")}
              greetingText={greetingText}
            />
          </div>
        )}

        {/* Windows */}
        {windows.map((win) => {
          if (win.isMinimized && win.animState !== "minimizing") return null;
          const animClass = getAnimClass(win.animState);

          return win.isTerminal ? (
            <div
              key={win.id}
              role="dialog"
              aria-label="Terminal"
              tabIndex={-1}
              onKeyDown={(e) => {
                if (e.key === "Escape") handleMinimizeWindow(win.id, e as unknown as React.MouseEvent);
              }}
              onClick={() => focusWindow(win.id)}
              className={`absolute flex flex-col overflow-hidden rounded-lg border border-[var(--boot-border)] bg-[var(--boot-surface)] font-mono text-[var(--boot-text)] shadow-2xl ${animClass} ${
                win.isMaximized ? "inset-0 h-full w-full rounded-none" : "h-[380px] w-[min(640px,calc(100vw-2rem))]"
              }`}
              style={{
                zIndex: win.isMaximized ? 5000 : win.zIndex,
                transformOrigin: "center bottom",
                ...(!win.isMaximized && { left: `${win.x}px`, top: `${win.y}px` }),
              }}
            >
              <div
                onMouseDown={(e) => startDragging(win.id, e, win.x, win.y)}
                className={`flex select-none items-center justify-between border-b border-[var(--boot-border)] rounded-t-lg bg-[#241f1a] px-4 py-2 ${
                  win.isMaximized ? "cursor-default" : "cursor-move active:cursor-grabbing"
                }`}
              >
                <div className="text-xs font-semibold tracking-wide text-[var(--boot-text-muted)]">
                  bash — guest@preeta.dev:{currentDir}
                </div>
                <div className="flex items-center gap-1">
                  <button type="button" aria-label="Minimize terminal" onClick={(e) => handleMinimizeWindow(win.id, e)} className="rounded p-1 text-[var(--boot-text-muted)] transition-colors hover:bg-[#332b24]">
                    <Minus className="h-3 w-3 stroke-[2.5]" />
                  </button>
                  <button type="button" aria-label="Maximize terminal" onClick={(e) => handleToggleMaximize(win.id, e)} className="rounded p-1 text-[var(--boot-text-muted)] transition-colors hover:bg-[#332b24]">
                    <Square className="h-2.5 w-2.5 stroke-[2.5]" />
                  </button>
                  <button type="button" aria-label="Close terminal" onClick={(e) => handleCloseWindow(win.id, e)} className="rounded p-1 text-[var(--boot-text-muted)] transition-colors hover:bg-red-600 hover:text-white">
                    <X className="h-3 w-3 stroke-[2.5]" />
                  </button>
                </div>
              </div>
              <div
                className="flex-1 overflow-y-auto p-4 text-[13px] leading-relaxed"
                onClick={() => document.getElementById("terminal-hidden-input")?.focus()}
              >
                {terminalHistory.map((line, index) => (
                  <div
                    key={index}
                    className={`mb-1 whitespace-pre-wrap break-words ${
                      line.type === "error"
                        ? "text-red-400"
                        : line.type === "input"
                          ? "font-semibold text-[var(--boot-ok)]"
                          : "italic text-[var(--boot-text-muted)]"
                    }`}
                  >
                    {line.text}
                  </div>
                ))}
                <form onSubmit={handleTerminalSubmit} className="mt-2 flex w-full items-center">
                  <span className="mr-2 select-none font-bold text-[var(--boot-ok)]">
                    guest@preeta.dev:{currentDir}$
                  </span>
                  <input
                    id="terminal-hidden-input"
                    type="text"
                    value={terminalInput}
                    onChange={(e) => setTerminalInput(e.target.value)}
                    onKeyDown={handleTerminalKeyDown}
                    aria-label="Terminal command"
                    className="flex-1 border-none bg-transparent p-0 font-mono text-[var(--boot-text)] caret-[var(--boot-accent)] outline-none focus:ring-0"
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                  />
                </form>
                <div ref={terminalBottomRef} />
              </div>
            </div>
          ) : (
            <div
              key={win.id}
              role="dialog"
              aria-label={win.name}
              tabIndex={-1}
              onKeyDown={(e) => {
                if (e.key === "Escape") handleMinimizeWindow(win.id, e as unknown as React.MouseEvent);
              }}
              onClick={() => focusWindow(win.id)}
              className={`absolute flex flex-col overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] shadow-2xl ${animClass} ${
                win.isMaximized ? "inset-0 h-full w-full rounded-none" : "h-[min(620px,calc(100vh-8rem))] w-[min(880px,calc(100vw-1.5rem))]"
              }`}
              style={{
                zIndex: win.isMaximized ? 5000 : win.zIndex,
                transformOrigin: "center bottom",
                ...(!win.isMaximized && { left: `${win.x}px`, top: `${win.y}px` }),
              }}
            >
              <div
                onMouseDown={(e) => startDragging(win.id, e, win.x, win.y)}
                className={`flex select-none items-center justify-between gap-4 rounded-t-xl border-b border-[var(--color-border)] bg-[var(--color-surface)] py-2.5 pl-4 pr-2 ${
                  win.isMaximized ? "cursor-default" : "cursor-move active:cursor-grabbing"
                }`}
              >
                <div className="flex max-w-[85%] flex-1 select-text items-center gap-1 truncate rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1 text-xs tracking-wide shadow-inner">
                  <span className="select-none text-[var(--color-text-muted)]">https://</span>
                  <span className="font-semibold text-[var(--color-text-secondary)]">preeta.dev/</span>
                  <span className="font-bold text-[var(--portfolio-purple)]">{win.slug ?? win.name}</span>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button type="button" aria-label={`Minimize ${win.name}`} onClick={(e) => handleMinimizeWindow(win.id, e)} className="rounded p-1.5 text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-bg)]">
                    <Minus className="h-3.5 w-3.5 stroke-[2.5]" />
                  </button>
                  <button type="button" aria-label={`Maximize ${win.name}`} onClick={(e) => handleToggleMaximize(win.id, e)} className="rounded p-1.5 text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-bg)]">
                    <Square className="h-3 w-3 stroke-[2.5]" />
                  </button>
                  <button type="button" aria-label={`Close ${win.name}`} onClick={(e) => handleCloseWindow(win.id, e)} className="rounded p-1.5 text-[var(--color-text-muted)] transition-colors hover:bg-red-500 hover:text-white">
                    <X className="h-3.5 w-3.5 stroke-[2.5]" />
                  </button>
                </div>
              </div>

              <div className="relative flex-1 overflow-y-auto bg-[var(--color-bg)]">
                {win.isResume ? (
                  <div className="flex h-full flex-col">
                    <div className="flex flex-shrink-0 items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2">
                      <span className="truncate font-mono text-xs text-[var(--color-text-muted)]">
                        {profile.resumeFileName}
                      </span>
                      <a
                        href={profile.resumeUrl}
                        download={profile.resumeFileName}
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1.5 rounded-lg bg-[var(--portfolio-accent)] px-3 py-1 text-xs font-semibold text-[var(--warm-on-accent)] transition-all hover:brightness-95"
                      >
                        <Download className="h-3 w-3" />
                        Download
                      </a>
                    </div>
                    <iframe
                      src={profile.resumeUrl}
                      className="w-full flex-1"
                      title="Resume"
                    />
                  </div>
                ) : win.isLoading ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                    <Loader2 className="h-7 w-7 animate-spin text-[var(--portfolio-purple)]" />
                    <p className="font-mono text-xs tracking-wider text-[var(--color-text-muted)]">
                      Loading Content...
                    </p>
                  </div>
                ) : (
                  <div className="dev-window-content mx-auto w-full max-w-4xl animate-[fadeIn_0.3s_ease-out] px-6 py-6 sm:px-8">
                    {win.component}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Taskbar */}
        {windows.length > 0 && (
          <div className="absolute bottom-6 left-1/2 z-[99999] flex max-w-[90vw] -translate-x-1/2 items-center gap-3 overflow-x-auto rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 px-4 py-2 shadow-2xl backdrop-blur-xl">
            {windows.map((win) => (
              <button
                key={win.id}
                type="button"
                onClick={() => handleRestoreWindow(win.id)}
                className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all ${
                  win.isMinimized
                    ? "border-transparent bg-[var(--color-bg)]/40 text-[var(--color-text-muted)]"
                    : "scale-105 border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-primary)] shadow-sm"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    win.isMinimized ? "bg-[var(--color-text-muted)]" : "bg-[var(--portfolio-accent)]"
                  }`}
                />
                {win.name}
              </button>
            ))}
          </div>
        )}

        {/* Confetti */}
        {confettiKey > 0 && (
          <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[999999] overflow-hidden">
            {CONFETTI_PIECES.map((piece) => (
              <span
                key={`${confettiKey}-${piece.id}`}
                className="absolute top-[-12px] block rounded-sm"
                style={{
                  left: `${piece.left}%`,
                  width: `${piece.size}px`,
                  height: `${piece.size * 0.6}px`,
                  background: piece.color,
                  animation: `confettiFall ${piece.duration}s ${piece.delay}s cubic-bezier(0.2, 0.6, 0.5, 1) forwards`,
                  ["--confetti-x" as string]: piece.x,
                  ["--confetti-rot" as string]: piece.rot,
                }}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
