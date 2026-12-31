"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (next: Theme) => void;
  openCommandPalette: () => void;
  isCommandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  openAssistant: (initialQuery?: string) => void;
  isAssistantOpen: boolean;
  setAssistantOpen: (open: boolean) => void;
  pendingAssistantQuery: string | null;
  clearPendingQuery: () => void;
}

const ShellContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");
  const [isCommandOpen, setCommandOpen] = useState(false);
  const [isAssistantOpen, setAssistantOpen] = useState(false);
  const [pendingAssistantQuery, setPendingAssistantQuery] = useState<string | null>(null);

  useEffect(() => {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "dark" || attr === "light") {
      setThemeState(attr);
      return;
    }
    const stored = window.localStorage.getItem("freq-theme");
    if (stored === "dark" || stored === "light") {
      setThemeState(stored);
      document.documentElement.setAttribute("data-theme", stored);
    } else {
      document.documentElement.setAttribute("data-theme", "light");
    }
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem("portfolio-theme", next);
    } catch {
      // Ignore storage access errors in private browsing modes.
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: Theme = prev === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      try {
        window.localStorage.setItem("freq-theme", next);
      } catch {
        // Ignore storage errors.
      }
      return next;
    });
  }, []);

  const openCommandPalette = useCallback(() => setCommandOpen(true), []);

  const openAssistant = useCallback((initialQuery?: string) => {
    if (initialQuery) setPendingAssistantQuery(initialQuery);
    setAssistantOpen(true);
  }, []);

  const clearPendingQuery = useCallback(() => setPendingAssistantQuery(null), []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((open) => !open);
      }
      if (event.key === "Escape") {
        setCommandOpen(false);
        setAssistantOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      toggleTheme,
      setTheme,
      openCommandPalette,
      isCommandOpen,
      setCommandOpen,
      openAssistant,
      isAssistantOpen,
      setAssistantOpen,
      pendingAssistantQuery,
      clearPendingQuery,
    }),
    [
      theme,
      toggleTheme,
      setTheme,
      openCommandPalette,
      isCommandOpen,
      openAssistant,
      isAssistantOpen,
      pendingAssistantQuery,
      clearPendingQuery,
    ]
  );

  return <ShellContext.Provider value={value}>{children}</ShellContext.Provider>;
}

export function useShell() {
  const ctx = useContext(ShellContext);
  if (!ctx) {
    throw new Error("useShell must be used inside ThemeProvider");
  }
  return ctx;
}
