"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  ExternalLink,
  FolderGit2,
  MessageSquareText,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_ITEMS, PROJECTS, SITE_PROFILE } from "@/data/portfolio";
import { useShell } from "@/components/ThemeProvider";
import { cn } from "@/lib/utils";

interface CommandEntry {
  id: string;
  label: string;
  group: "Pages" | "Projects" | "Actions";
  hint?: string;
  action: () => void;
  icon: typeof ArrowRight;
}

export function CommandPalette() {
  const router = useRouter();
  const {
    isCommandOpen,
    setCommandOpen,
    theme,
    toggleTheme,
    openAssistant,
  } = useShell();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isCommandOpen) {
      setQuery("");
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isCommandOpen]);

  const entries = useMemo<CommandEntry[]>(() => {
    const pages: CommandEntry[] = [
      {
        id: "home",
        label: "Home",
        group: "Pages",
        hint: "Overview",
        icon: ArrowRight,
        action: () => router.push("/"),
      },
      ...NAV_ITEMS.map((item) => ({
        id: `page-${item.href}`,
        label: item.label,
        group: "Pages" as const,
        hint: item.href,
        icon: BookOpen,
        action: () => router.push(item.href),
      })),
    ];

    const projectItems: CommandEntry[] = PROJECTS.map((p) => ({
      id: `project-${p.slug}`,
      label: p.shortTitle,
      group: "Projects",
      hint: p.status,
      icon: FolderGit2,
      action: () => router.push(`/projects/${p.slug}`),
    }));

    const actions: CommandEntry[] = [
      {
        id: "assistant",
        label: "Ask Portfolio Assistant",
        group: "Actions",
        hint: "Verified Q&A",
        icon: MessageSquareText,
        action: () => openAssistant(),
      },
      {
        id: "theme",
        label: theme === "light" ? "Switch to dark mode" : "Switch to light mode",
        group: "Actions",
        hint: "Appearance",
        icon: theme === "light" ? Moon : Sun,
        action: () => toggleTheme(),
      },
      {
        id: "github",
        label: "Open GitHub profile",
        group: "Actions",
        hint: SITE_PROFILE.githubUsername,
        icon: ExternalLink,
        action: () => window.open(SITE_PROFILE.githubUrl, "_blank", "noopener,noreferrer"),
      },
    ];

    return [...pages, ...projectItems, ...actions];
  }, [router, theme, toggleTheme, openAssistant]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return entries;
    return entries.filter(
      (e) =>
        e.label.toLowerCase().includes(term) ||
        e.group.toLowerCase().includes(term) ||
        (e.hint && e.hint.toLowerCase().includes(term))
    );
  }, [entries, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  function runEntry(entry: CommandEntry | undefined) {
    if (!entry) return;
    setCommandOpen(false);
    entry.action();
  }

  return (
    <AnimatePresence>
      {isCommandOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            onClick={() => setCommandOpen(false)}
            className="fixed inset-0 bg-ink/35 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.99 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-[8px] border border-line-strong bg-surface"
            style={{ boxShadow: "var(--shadow-overlay)" }}
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-ink-muted" strokeWidth={1.6} aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActiveIndex((prev) =>
                      filtered.length === 0 ? 0 : (prev + 1) % filtered.length
                    );
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActiveIndex((prev) =>
                      filtered.length === 0
                        ? 0
                        : (prev - 1 + filtered.length) % filtered.length
                    );
                  } else if (e.key === "Enter") {
                    e.preventDefault();
                    runEntry(filtered[activeIndex]);
                  }
                }}
                placeholder="Jump to pages, case studies, or actions..."
                className="w-full bg-transparent text-[15px] text-ink placeholder:text-ink-muted focus:outline-none"
                aria-label="Search commands"
              />
              <button
                type="button"
                onClick={() => setCommandOpen(false)}
                aria-label="Close command palette"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[4px] text-ink-muted hover:bg-elevated hover:text-ink"
              >
                <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-[14px] text-ink-muted">
                  No matching pages or projects for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <ul role="listbox" aria-label="Search results" className="space-y-0.5">
                  {filtered.map((entry, index) => {
                    const Icon = entry.icon;
                    const active = index === activeIndex;
                    return (
                      <li key={entry.id} role="option" aria-selected={active}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(index)}
                          onClick={() => runEntry(entry)}
                          className={cn(
                            "flex w-full cursor-pointer items-center justify-between gap-3 rounded-[4px] px-3 py-2.5 text-left text-[14px] transition-colors",
                            active
                              ? "bg-accent-soft text-accent"
                              : "text-ink hover:bg-elevated"
                          )}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                            <span className="truncate font-medium">{entry.label}</span>
                          </span>
                          <span className="shrink-0 font-mono text-[11px] text-ink-muted">
                            {entry.hint ?? entry.group}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-line bg-canvas/70 px-4 py-2 font-mono text-[11px] text-ink-muted">
              <span>Arrow keys to move · Enter to select</span>
              <span>Esc to close</span>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
