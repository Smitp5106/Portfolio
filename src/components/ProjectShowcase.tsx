"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { AlbumArtwork } from "@/components/AlbumArtwork";
import { StatusBadge } from "@/components/StatusBadge";
import { PROJECTS, SMALL_PROJECTS } from "@/data/portfolio";
import type { ProjectCategory } from "@/types/portfolio";
import { cn } from "@/lib/utils";

const FILTERS: ("All" | ProjectCategory)[] = [
  "All",
  "AI/ML",
  "Research",
  "Web Development",
  "IoT & Embedded",
  "Software Engineering",
];

export function ProjectShowcase() {
  const [selected, setSelected] = useState<"All" | ProjectCategory>("All");

  const filteredProjects = useMemo(() => {
    if (selected === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(selected));
  }, [selected]);

  const filteredSmall = useMemo(() => {
    if (selected === "All") return SMALL_PROJECTS;
    return SMALL_PROJECTS.filter((p) => p.category === selected);
  }, [selected]);

  return (
    <div className="space-y-16">
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2.5 border-b border-line-strong pb-5"
      >
        {FILTERS.map((filter) => {
          const active = selected === filter;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(filter)}
              className={cn(
                "cursor-pointer border border-line-strong px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase transition-colors",
                active
                  ? "bg-[#121114] text-[#B7F34D]"
                  : "bg-surface text-ink hover:bg-accent hover:text-[#121114]"
              )}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {filteredProjects.length === 0 ? (
        <p className="border border-dashed border-line-strong py-12 text-center text-[15px] text-ink-secondary">
          No major releases match this category.
        </p>
      ) : (
        <div className="space-y-20">
          {filteredProjects.map((project, idx) => {
            const isWide = idx % 3 === 0;
            const flipped = idx % 2 === 1;
            return (
              <article
                key={project.slug}
                className={cn(
                  "grid items-center gap-8 border-b border-line pb-16",
                  isWide
                    ? "lg:grid-cols-[1.35fr_0.85fr]"
                    : "lg:grid-cols-2"
                )}
              >
                <div className={cn(flipped && "lg:order-2")}>
                  <Link href={`/projects/${project.slug}`} className="block">
                    <AlbumArtwork
                      slug={project.slug}
                      index={project.index}
                      title={project.shortTitle}
                      year={project.year}
                      variant={isWide ? "banner" : "card"}
                      className={cn(
                        "print-shadow transition-transform duration-300 hover:rotate-0",
                        idx % 3 === 0 ? "-rotate-1" : idx % 3 === 1 ? "rotate-1" : "rotate-0"
                      )}
                    />
                  </Link>
                </div>

                <div className={cn("space-y-4", flipped && "lg:order-1")}>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[11px] font-medium text-accent uppercase tabular-nums">
                      EXH / {project.index}
                    </span>
                    <StatusBadge status={project.status} />
                  </div>

                  <h2 className="font-display text-[clamp(2rem,4vw,3.3rem)] leading-[0.96] font-bold tracking-[-0.035em] text-ink">
                    <Link href={`/projects/${project.slug}`} className="hover:text-accent">
                      {project.title}
                    </Link>
                  </h2>

                  <p className="max-w-[58ch] text-[15px] leading-relaxed text-ink-secondary">
                    {project.summary}
                  </p>

                  <p className="font-mono text-[11px] text-ink-muted uppercase">
                    {project.techStack.slice(0, 6).join(" · ")}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex h-10 items-center gap-1.5 border border-line-strong bg-accent px-4 text-[13px] font-semibold text-[#121114] hover:bg-accent-hover"
                    >
                      Case study <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-10 items-center gap-1.5 border border-line-strong bg-surface px-3.5 font-mono text-[12px] text-ink hover:bg-[#121114] hover:text-[#F3EEE4]"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" /> Repo
                      </a>
                    ) : null}
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-10 items-center gap-1.5 border border-line-strong bg-lime px-3.5 font-mono text-[12px] font-medium text-[#121114]"
                      >
                        Live demo <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {filteredSmall.length > 0 ? (
        <section aria-labelledby="small-projects-heading" className="pt-2">
          <h2
            id="small-projects-heading"
            className="mb-6 font-display text-3xl font-bold tracking-tight text-ink"
          >
            SMALLER BUILDS &amp; COURSEWORK.
          </h2>

          <div className="divide-y divide-line border-t border-b border-line-strong">
            {filteredSmall.map((item) => (
              <div
                key={item.title}
                className="grid gap-2 py-4 sm:grid-cols-[220px_1fr_auto] sm:items-center sm:gap-6"
              >
                <h3 className="font-heading text-[16px] font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="text-[14px] text-ink-secondary">{item.description}</p>
                <div className="flex items-center gap-4 font-mono text-[11px] text-ink-muted">
                  <span>{item.stack.join(" · ")}</span>
                  {item.githubUrl ? (
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-accent hover:underline"
                    >
                      Code <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
