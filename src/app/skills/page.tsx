import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Categorized programming, AI/ML, frontend, mobile, backend, database, IoT, and developer tools used by Smit Patel, with no fabricated proficiency bars.",
};

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <header className="max-w-4xl border-b border-line-strong pb-12">
        <h1 className="font-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.96] font-bold tracking-[-0.04em] text-ink">
          TOOLS OF THE <span className="text-accent">TRADE</span>.
        </h1>
        <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.68] text-ink-secondary">
          Grouped by domain with practical context rather than arbitrary percentage bars. Click through to the case studies to see where each tool is used.
        </p>
      </header>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {SKILL_GROUPS.map((group) => (
          <section
            key={group.category}
            className="rounded-[8px] border border-line bg-surface p-6"
          >
            <h2 className="font-heading text-2xl tracking-tight text-ink">
              {group.category}
            </h2>
            <p className="mt-1.5 text-[14px] leading-relaxed text-ink-secondary">
              {group.summary}
            </p>

            <ul className="mt-5 divide-y divide-line border-t border-line">
              {group.items.map((item) => (
                <li
                  key={item.name}
                  className="flex items-baseline justify-between gap-4 py-2.5 text-[14px]"
                >
                  <span className="font-medium text-ink">{item.name}</span>
                  {item.context ? (
                    <span className="text-right font-mono text-[12px] text-ink-muted">
                      {item.context}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-[8px] border border-line bg-elevated/60 p-6">
        <div>
          <h2 className="font-heading text-xl text-ink">
            See these tools in working repositories
          </h2>
          <p className="mt-1 text-[14px] text-ink-secondary">
            Every core technology listed above appears in documented coursework or public GitHub projects.
          </p>
        </div>
        <Link
          href="/projects"
          className="inline-flex h-10 items-center gap-2 rounded-[4px] bg-accent px-4 text-[13px] font-medium text-accent-ink transition-colors hover:bg-accent-hover"
        >
          Browse projects
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
