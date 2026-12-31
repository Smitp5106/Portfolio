"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { useShell } from "@/components/ThemeProvider";
import { cn } from "@/lib/utils";

const HEADER_LINKS = [
  { label: "Work", href: "/projects" },
  { label: "Experiments", href: "/experiments" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const { theme, toggleTheme, openCommandPalette } = useShell();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-30 border-b border-line-strong bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-5 sm:px-10">
        <Link
          href="/"
          className="group inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap"
          aria-label="Smit Patel Home"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-line-strong bg-[#121114] font-display text-[13px] font-extrabold text-[#F3EEE4] transition-transform group-hover:-rotate-6">
            SP
          </span>
          <span className="hidden font-mono text-[11px] tracking-wider text-ink-muted uppercase sm:inline">
            Smit Patel
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {HEADER_LINKS.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative text-[14px] font-medium whitespace-nowrap transition-colors",
                  active
                    ? "text-ink after:absolute after:right-0 after:bottom-[-6px] after:left-0 after:h-[2px] after:bg-accent"
                    : "text-ink-secondary hover:text-ink"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command palette"
            className="hidden h-8 w-8 cursor-pointer items-center justify-center border border-line-strong bg-surface text-ink transition-colors hover:bg-elevated sm:inline-flex"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-line-strong bg-surface text-ink transition-colors hover:bg-elevated"
          >
            {theme === "light" ? <Moon className="h-3.5 w-3.5" aria-hidden="true" /> : <Sun className="h-3.5 w-3.5" aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-line-strong bg-surface text-ink md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div id="mobile-nav" className="border-t border-line-strong bg-surface px-5 py-3 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-line">
            {HEADER_LINKS.map((item) => (
              <Link key={item.href} href={item.href} className="flex min-h-[44px] items-center text-[15px] font-medium text-ink">
                {item.label}
              </Link>
            ))}
            <Link href="/research" className="flex min-h-[44px] items-center text-[15px] text-ink-secondary">
              Research
            </Link>
            <Link href="/skills" className="flex min-h-[44px] items-center text-[15px] text-ink-secondary">
              Skills
            </Link>
            <Link href="/education" className="flex min-h-[44px] items-center text-[15px] text-ink-secondary">
              Education
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
