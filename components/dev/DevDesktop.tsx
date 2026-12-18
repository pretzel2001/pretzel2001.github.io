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
  { name: "About Me", slug: "about-me", lightBg: "bg-[#8B739E]", darkBg: "dark:bg-[#523E63]", component: <About /> },
  { name: "Work Experience", slug: "work-experience", lightBg: "bg-[#655573]", darkBg: "dark:bg-[#342B3E]", component: <Experience /> },
  { name: "Education", slug: "education", lightBg: "bg-[#7A6B88]", darkBg: "dark:bg-[#433A4F]", component: <Education /> },
  { name: "Skills", slug: "skills", lightBg: "bg-[#857296]", darkBg: "dark:bg-[#4A3B5C]", component: <Skills /> },
  { name: "Projects", slug: "projects", lightBg: "bg-[#9A8AA6]", darkBg: "dark:bg-[#5E526B]", component: <Projects /> },
  { name: "Blogs", slug: "blogs", lightBg: "bg-[#544F7C]", darkBg: "dark:bg-[#2B274F]", component: <BlogPreview /> },
  { name: "Contact Me", slug: "contact-me", lightBg: "bg-[#3D3B63]", darkBg: "dark:bg-[#1E1D3B]", component: <Contact /> },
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

const CONFETTI_COLORS = ["#a855f7", "#6366f1", "#38bdf8", "#34d399", "#fbbf24", "#f472b6"];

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
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/90 shadow-2xl backdrop-blur-xl dark:border-zinc-800 dark:bg-[#15141B]/95">
        <div className="flex items-center justify-between border-b border-zinc-200/80 bg-zinc-100/80 px-4 py-2.5 dark:border-zinc-800 dark:bg-[#1B1A22]">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
            welcome — preeta.os
          </span>
          <span className="w-10" />
        </div>

        <div className="p-6 sm:p-7">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-purple-600 dark:text-purple-400">
            {greetingText}
            <span className="ml-0.5 inline-block h-3 w-[2px] animate-pulse bg-purple-500 align-middle" />
          </p>
          <h2 className="font-sans text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-[1.7rem]">
            {profile.name}
          </h2>
          <p className="mt-1 font-sans text-sm font-semibold text-purple-600 dark:text-purple-400">
            {profile.role}
          </p>
          <p className="mt-3 font-sans text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">
            {profile.shortBio}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {[profile.availability, profile.location, profile.timezone].map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-sans text-[11px] font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
              >
                {chip}
              </span>
            ))}
          </div>

          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onOpenFolder("projects")}
              className="rounded-xl bg-gradient-to-r from-purple-600 to-blue-500 px-4 py-2.5 font-sans text-xs font-bold text-white shadow-lg shadow-purple-500/20 transition-transform duration-200 hover:-translate-y-0.5"
            >
              View my work
            </button>
            <button
              type="button"
              onClick={onOpenResume}
              className="rounded-xl border border-zinc-200 bg-white px-4 py-2.5 font-sans text-xs font-semibold text-zinc-800 transition-colors hover:border-purple-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            >
              Open resume
            </button>
            <button
              type="button"
              onClick={onOpenTerminal}
              className="rounded-xl border border-zinc-200 bg-white px-4 py-2.5 font-sans text-xs font-semibold text-zinc-800 transition-colors hover:border-emerald-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            >
              Launch terminal
            </button>
            <button
              type="button"
              onClick={onClassic}
              className="rounded-xl border border-zinc-200 bg-white px-4 py-2.5 font-sans text-xs font-semibold text-zinc-800 transition-colors hover:border-purple-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            >
              Classic view
            </button>
          </div>

          <p className="mt-4 text-center font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
            Drag windows around · try the terminal · <kbd className="rounded border border-zinc-300 px-1 dark:border-zinc-700">sudo hire-me</kbd>
          </p>
        </div>
      </div>
    </div>
  );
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
        const defaultX = typeof window !== "undefined" ? Math.max(window.innerWidth * 0.2 + indexOffset * 34, 40) : 120;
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

    const newLines: TerminalLine[] = [{ text: `preeta@dev:${currentDir}# ${cleanCmd}`, type: "input" }];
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
            "  whoami                 short intro",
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
          text: `${profile.name} — ${profile.role}\n${profile.availability} · ${profile.location} (${profile.timezone})`,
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
            "       ▄▄▄        preeta@dev",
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
        className="relative h-screen w-full select-none overflow-hidden bg-[#FAF8F5] transition-colors duration-500 dark:bg-[#14131A]"
        style={{ fontFamily: "var(--font-jakarta), system-ui, sans-serif" }}
      >
        {/* Wallpaper */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="bg-grid absolute inset-0 opacity-60" />
          <div className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-purple-500/15 blur-[100px]" />
          <div className="absolute -bottom-40 -left-24 h-[26rem] w-[26rem] rounded-full bg-blue-500/10 blur-[110px]" />
        </div>

        {/* Top-right controls */}
        {!isAnyWindowMaximized && (
          <div className="pointer-events-none fixed right-5 top-5 z-[9999] flex items-center gap-2 sm:right-7 sm:top-6">
            <button
              type="button"
              onClick={() => setViewMode("normal")}
              className="pointer-events-auto flex items-center gap-1.5 rounded-xl border border-zinc-300/60 bg-white/70 px-3 py-2 text-xs font-bold text-zinc-700 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-400 hover:text-purple-600 dark:border-zinc-700/60 dark:bg-zinc-900/70 dark:text-zinc-200 dark:hover:text-purple-300"
            >
              Classic View
            </button>
            <button
              type="button"
              onClick={() => setTheme(isDarkMode ? "light" : "dark")}
              className="pointer-events-auto rounded-xl border border-zinc-300/60 bg-white/70 p-2.5 text-zinc-700 shadow-sm backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 dark:border-zinc-700/60 dark:bg-zinc-900/70 dark:text-purple-300"
              aria-label={isDarkMode ? "Switch to light theme" : "Switch to dark theme"}
            >
              {isDarkMode ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
          </div>
        )}

        {/* Onboarding hint */}
        {showHint && windows.length === 0 && !isAnyWindowMaximized && (
          <div className="pointer-events-auto absolute left-1/2 top-6 z-30 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-zinc-300/70 bg-white/80 px-3.5 py-1.5 font-mono text-[11px] text-zinc-600 shadow-sm backdrop-blur-md sm:flex dark:border-zinc-700/70 dark:bg-zinc-900/80 dark:text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Tip: click a folder, or open Terminal and type{" "}
            <code className="rounded bg-zinc-200 px-1 dark:bg-zinc-800">help</code>
            <button
              type="button"
              onClick={() => setShowHint(false)}
              aria-label="Dismiss tip"
              className="ml-1 rounded p-0.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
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
            <span className="flex h-[42px] w-[52px] items-center justify-center rounded-lg border border-zinc-700/50 bg-zinc-800 shadow-md transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:rotate-1 dark:bg-zinc-950">
              <Terminal className="h-5 w-5 text-emerald-400" />
            </span>
            <span className="mt-1.5 text-[11px] font-bold tracking-wide text-zinc-800 dark:text-zinc-100">
              Terminal
            </span>
          </button>

          <button
            type="button"
            onClick={handleOpenResume}
            className="desktop-icon group flex w-full flex-col items-center text-center"
            style={{ animationDelay: "100ms" }}
          >
            <span className="relative flex h-[50px] w-[42px] items-center justify-center rounded-sm border border-zinc-300 bg-white shadow-md transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:rotate-1 dark:border-zinc-400">
              <span className="absolute right-0 top-0 h-0 w-0 border-l-[10px] border-t-[10px] border-l-transparent border-t-zinc-200 dark:border-t-zinc-300" />
              <FileText className="h-5 w-5 text-red-500" />
            </span>
            <span className="mt-1.5 text-[11px] font-bold tracking-wide text-zinc-800 dark:text-zinc-100">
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
              <span className="mt-1.5 max-w-[92px] break-words text-[11px] font-medium leading-tight tracking-wide text-zinc-800 dark:text-zinc-200">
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
              className={`absolute flex flex-col overflow-hidden rounded-lg border border-[#2D2D37] bg-[#1E1E24] font-mono text-[#F1F1F7] shadow-2xl ${animClass} ${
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
                className={`flex select-none items-center justify-between border-b border-[#3E3E4F] rounded-t-lg bg-[#2D2D37] px-4 py-2 ${
                  win.isMaximized ? "cursor-default" : "cursor-move active:cursor-grabbing"
                }`}
              >
                <div className="text-xs font-semibold tracking-wide text-zinc-300">
                  bash — preeta@dev:{currentDir}
                </div>
                <div className="flex items-center gap-1">
                  <button type="button" aria-label="Minimize terminal" onClick={(e) => handleMinimizeWindow(win.id, e)} className="rounded p-1 text-zinc-400 transition-colors hover:bg-zinc-700">
                    <Minus className="h-3 w-3 stroke-[2.5]" />
                  </button>
                  <button type="button" aria-label="Maximize terminal" onClick={(e) => handleToggleMaximize(win.id, e)} className="rounded p-1 text-zinc-400 transition-colors hover:bg-zinc-700">
                    <Square className="h-2.5 w-2.5 stroke-[2.5]" />
                  </button>
                  <button type="button" aria-label="Close terminal" onClick={(e) => handleCloseWindow(win.id, e)} className="rounded p-1 text-zinc-400 transition-colors hover:bg-red-600 hover:text-white">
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
                          ? "font-semibold text-emerald-400"
                          : "italic text-purple-300"
                    }`}
                  >
                    {line.text}
                  </div>
                ))}
                <form onSubmit={handleTerminalSubmit} className="mt-2 flex w-full items-center">
                  <span className="mr-2 select-none font-bold text-emerald-400">
                    preeta@dev:{currentDir}#
                  </span>
                  <input
                    id="terminal-hidden-input"
                    type="text"
                    value={terminalInput}
                    onChange={(e) => setTerminalInput(e.target.value)}
                    onKeyDown={handleTerminalKeyDown}
                    aria-label="Terminal command"
                    className="flex-1 border-none bg-transparent p-0 font-mono text-[#F1F1F7] caret-purple-400 outline-none focus:ring-0"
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
              className={`absolute flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-[#FAF9F6] shadow-2xl dark:border-zinc-800/80 dark:bg-[#121115] ${animClass} ${
                win.isMaximized ? "inset-0 h-full w-full rounded-none" : "h-[min(500px,calc(100vh-8rem))] w-[min(740px,calc(100vw-1.5rem))]"
              }`}
              style={{
                zIndex: win.isMaximized ? 5000 : win.zIndex,
                transformOrigin: "center bottom",
                ...(!win.isMaximized && { left: `${win.x}px`, top: `${win.y}px` }),
              }}
            >
              <div
                onMouseDown={(e) => startDragging(win.id, e, win.x, win.y)}
                className={`flex select-none items-center justify-between gap-4 rounded-t-xl border-b border-zinc-200 bg-zinc-100 py-2.5 pl-4 pr-2 dark:border-zinc-800 dark:bg-[#1A191E] ${
                  win.isMaximized ? "cursor-default" : "cursor-move active:cursor-grabbing"
                }`}
              >
                <div className="flex max-w-[85%] flex-1 select-text items-center gap-1 truncate rounded-md border border-zinc-200/80 bg-white px-3 py-1 text-xs tracking-wide shadow-inner dark:border-zinc-800 dark:bg-[#0F0E12]">
                  <span className="select-none text-zinc-400 dark:text-zinc-600">https://</span>
                  <span className="font-semibold text-zinc-700 dark:text-zinc-200">preeta.dev/</span>
                  <span className="font-bold text-purple-600 dark:text-purple-400">{win.slug ?? win.name}</span>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button type="button" aria-label={`Minimize ${win.name}`} onClick={(e) => handleMinimizeWindow(win.id, e)} className="rounded p-1.5 text-zinc-500 transition-colors hover:bg-zinc-200 dark:text-zinc-400 dark:hover:bg-zinc-800">
                    <Minus className="h-3.5 w-3.5 stroke-[2.5]" />
                  </button>
                  <button type="button" aria-label={`Maximize ${win.name}`} onClick={(e) => handleToggleMaximize(win.id, e)} className="rounded p-1.5 text-zinc-500 transition-colors hover:bg-zinc-200 dark:text-zinc-400 dark:hover:bg-zinc-800">
                    <Square className="h-3 w-3 stroke-[2.5]" />
                  </button>
                  <button type="button" aria-label={`Close ${win.name}`} onClick={(e) => handleCloseWindow(win.id, e)} className="rounded p-1.5 text-zinc-500 transition-colors hover:bg-red-500 hover:text-white dark:text-zinc-400">
                    <X className="h-3.5 w-3.5 stroke-[2.5]" />
                  </button>
                </div>
              </div>

              <div className="relative flex-1 overflow-y-auto bg-white dark:bg-[#0B0A0D]">
                {win.isResume ? (
                  <div className="flex h-full flex-col">
                    <div className="flex flex-shrink-0 items-center justify-between border-b border-zinc-200 bg-zinc-50 px-4 py-2 dark:border-zinc-800 dark:bg-[#111014]">
                      <span className="truncate font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {profile.resumeFileName}
                      </span>
                      <a
                        href={profile.resumeUrl}
                        download={profile.resumeFileName}
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1.5 rounded-lg bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700 transition-colors hover:bg-purple-200 dark:bg-purple-900/40 dark:text-purple-300 dark:hover:bg-purple-800/50"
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
                    <Loader2 className="h-7 w-7 animate-spin text-purple-600 dark:text-purple-400" />
                    <p className="font-mono text-xs tracking-wider text-zinc-500 dark:text-zinc-400">
                      Loading Content...
                    </p>
                  </div>
                ) : (
                  <div className="h-full w-full animate-[fadeIn_0.3s_ease-out] items-start justify-start overflow-y-auto p-8">
                    <div className="mx-auto w-full max-w-4xl">{win.component}</div>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Taskbar */}
        {windows.length > 0 && (
          <div className="absolute bottom-6 left-1/2 z-[99999] flex max-w-[90vw] -translate-x-1/2 items-center gap-3 overflow-x-auto rounded-2xl border border-zinc-200/60 bg-zinc-100/90 px-4 py-2 shadow-2xl backdrop-blur-xl dark:border-zinc-800/60 dark:bg-zinc-900/90">
            {windows.map((win) => (
              <button
                key={win.id}
                type="button"
                onClick={() => handleRestoreWindow(win.id)}
                className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all ${
                  win.isMinimized
                    ? "border-transparent bg-zinc-200/40 text-zinc-400 dark:bg-zinc-800/40 dark:text-zinc-500"
                    : "scale-105 border-zinc-200 bg-white text-zinc-800 shadow-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    win.isMinimized ? "bg-zinc-400 dark:bg-zinc-600" : "bg-purple-500"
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
