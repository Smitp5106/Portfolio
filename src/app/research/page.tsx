import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { RESEARCH_INTEREST_TOPICS, RESEARCH_ITEMS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Research",
  description:
    "AI/ML research projects, technical explorations, and conceptual directions by Smit Patel, clearly distinguishing active work from concepts.",
};

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <header className="max-w-4xl border-b border-line-strong pb-12">
        <h1 className="font-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.96] font-bold tracking-[-0.04em] text-ink">
          THINGS I&apos;M <span className="text-purple">CURIOUS</span> ABOUT.
        </h1>
        <p className="mt-4 max-w-[64ch] text-[16px] leading-[1.68] text-ink-secondary">
          Below is a clear separation between active research repositories, applied engineering explorations, and early-stage conceptual interests. No unpublished paper or fabricated result is claimed.
        </p>
      </header>

      <section className="divide-y divide-line border-b border-line">
        {RESEARCH_ITEMS.map((item) => (
          <article key={item.id} className="grid gap-6 py-10 lg:grid-cols-[1.3fr_0.9fr]">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <StatusBadge status={item.status} />
                <span className="font-mono text-[12px] text-ink-muted">
                  {item.domain}
                </span>
              </div>

              <h2 className="font-heading text-[28px] leading-tight tracking-tight text-ink sm:text-[32px]">
                {item.title}
              </h2>

              <p className="max-w-[64ch] text-[15px] leading-[1.7] text-ink-secondary">
                {item.summary}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {item.methods.map((method) => (
                  <span
                    key={method}
                    className="rounded-[4px] border border-line bg-surface px-2.5 py-1 font-mono text-[12px] text-ink-secondary"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-5 rounded-[8px] border border-line bg-surface p-6">
              <div>
                <h3 className="font-mono text-[11px] font-medium tracking-wider text-ink-muted uppercase">
                  Key notes
                </h3>
                <ul className="mt-3 space-y-2.5 text-[14px] leading-relaxed text-ink-secondary">
                  {item.highlights.map((h) => (
                    <li key={h} className="border-l-2 border-accent/40 pl-3">
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-line pt-4">
                {item.relatedSlug ? (
                  <Link
                    href={`/projects/${item.relatedSlug}`}
                    className="inline-flex h-9 items-center gap-1.5 rounded-[4px] bg-accent px-3.5 text-[13px] font-medium text-accent-ink hover:bg-accent-hover"
                  >
                    Case study
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ) : null}
                {item.githubUrl ? (
                  <a
                    href={item.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-[4px] border border-line-strong bg-canvas px-3.5 text-[13px] font-medium text-ink hover:border-accent hover:text-accent"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    Repository
                  </a>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="pt-14">
        <h2 className="font-heading text-2xl tracking-tight text-ink sm:text-[28px]">
          Broader research interests
        </h2>
        <p className="mt-2 max-w-[60ch] text-[14px] text-ink-secondary">
          Topics I actively read about, study alongside coursework, and aim to pursue in future research internships or graduate work.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {RESEARCH_INTEREST_TOPICS.map((topic) => (
            <span
              key={topic}
              className="rounded-[4px] border border-line-strong bg-surface px-3.5 py-2 text-[14px] text-ink"
            >
              {topic}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
