import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertCircle, ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { AlbumArtwork } from "@/components/AlbumArtwork";
import { ArchitectureExplorer } from "@/components/ArchitectureExplorer";
import { StatusBadge } from "@/components/StatusBadge";
import { getProjectBySlug, PROJECTS } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.shortTitle,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject =
    currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

  return (
    <article className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-ink-secondary transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          Back to all projects
        </Link>
      </div>

      <header className="border-b border-line pb-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[12px] text-ink-muted tabular-nums">
            Case Study {project.index}
          </span>
          <StatusBadge status={project.status} />
          <span className="font-mono text-[12px] text-ink-muted tabular-nums">
            {project.year}
          </span>
        </div>

        <h1 className="font-display mt-4 max-w-4xl text-[clamp(2.2rem,4.6vw,3.75rem)] leading-[1.08] font-normal tracking-tight text-ink">
          {project.title}
        </h1>
        <p className="mt-4 max-w-[65ch] text-[18px] leading-[1.6] text-ink-secondary">
          {project.subtitle}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-[4px] bg-accent px-4 text-[13px] font-medium text-accent-ink transition-colors hover:bg-accent-hover"
            >
              <Github className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              View source on GitHub
            </a>
          ) : null}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-[4px] border border-line-strong bg-surface px-4 text-[13px] font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              Open live demo
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            </a>
          ) : null}
          {project.secondaryGithubUrl ? (
            <a
              href={project.secondaryGithubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-[4px] border border-line bg-surface px-4 text-[13px] font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
            >
              Secondary repo
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            </a>
          ) : null}
        </div>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-[4px] border border-line bg-surface px-2.5 py-1 font-mono text-[12px] text-ink-secondary"
            >
              {tech}
            </span>
          ))}
        </div>
      </header>

      {project.disclaimer ? (
        <div className="mt-8 flex items-start gap-3 rounded-[6px] border border-line-strong bg-elevated/65 px-4 py-3.5 text-[14px] leading-relaxed text-ink-secondary">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={1.6} aria-hidden="true" />
          <p>{project.disclaimer}</p>
        </div>
      ) : null}

      <div className="mt-8">
        <AlbumArtwork
          slug={project.slug}
          index={project.index}
          title={project.shortTitle}
          year={project.year}
          variant="banner"
        />
      </div>

      {project.image ? (
        <figure className="mt-10 overflow-hidden rounded-[8px] border border-line-strong bg-surface">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={1600}
            height={1000}
            className="h-auto w-full object-cover"
          />
          <figcaption className="border-t border-line px-4 py-2.5 font-mono text-[12px] text-ink-muted">
            {project.image.caption}
          </figcaption>
        </figure>
      ) : null}

      {/* Problem / Motivation / Solution */}
      <div className="mt-12 grid gap-10 border-b border-line pb-12 lg:grid-cols-2">
        <div className="space-y-6">
          <section>
            <h2 className="font-heading text-2xl tracking-tight text-ink">Overview</h2>
            <p className="mt-2.5 max-w-[65ch] text-[15px] leading-[1.7] text-ink-secondary">
              {project.overview}
            </p>
          </section>
          <section>
            <h2 className="font-heading text-2xl tracking-tight text-ink">Problem statement</h2>
            <p className="mt-2.5 max-w-[65ch] text-[15px] leading-[1.7] text-ink-secondary">
              {project.problemStatement}
            </p>
          </section>
        </div>

        <div className="space-y-6">
          <section>
            <h2 className="font-heading text-2xl tracking-tight text-ink">Motivation</h2>
            <p className="mt-2.5 max-w-[65ch] text-[15px] leading-[1.7] text-ink-secondary">
              {project.motivation}
            </p>
          </section>
          <section>
            <h2 className="font-heading text-2xl tracking-tight text-ink">Proposed solution</h2>
            <p className="mt-2.5 max-w-[65ch] text-[15px] leading-[1.7] text-ink-secondary">
              {project.proposedSolution}
            </p>
          </section>
        </div>
      </div>

      {/* Interactive Architecture Explorer */}
      <div className="my-12">
        <ArchitectureExplorer
          title={`${project.shortTitle} System Pipeline`}
          nodes={project.architecture}
        />
      </div>

      {/* Features & Implementation */}
      <div className="grid gap-10 border-b border-line pb-12 lg:grid-cols-2">
        <section>
          <h2 className="font-heading text-2xl tracking-tight text-ink">Key features</h2>
          <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-ink-secondary">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-heading text-2xl tracking-tight text-ink">
            Implementation notes
          </h2>
          <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-ink-secondary">
            {project.implementationNotes.map((note) => (
              <li key={note} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-line-strong" aria-hidden="true" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Challenges & Learnings */}
      <div className="grid gap-10 py-12 lg:grid-cols-2">
        <section className="rounded-[6px] border border-line bg-surface p-6">
          <h2 className="font-heading text-2xl tracking-tight text-ink">Challenges faced</h2>
          <ul className="mt-4 space-y-2.5 text-[14px] leading-relaxed text-ink-secondary">
            {project.challenges.map((item) => (
              <li key={item} className="border-l-2 border-line-strong pl-3">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-[6px] border border-line bg-surface p-6">
          <h2 className="font-heading text-2xl tracking-tight text-ink">What I learned</h2>
          <ul className="mt-4 space-y-2.5 text-[14px] leading-relaxed text-ink-secondary">
            {project.learnings.map((item) => (
              <li key={item} className="border-l-2 border-accent/45 pl-3">
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Prev / Next Navigation */}
      <nav
        aria-label="Adjacent case studies"
        className="grid gap-4 border-t border-line pt-8 sm:grid-cols-2"
      >
        {prevProject ? (
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group rounded-[6px] border border-line bg-surface p-4 transition-colors hover:border-accent"
          >
            <p className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted uppercase">
              <ArrowLeft className="h-3 w-3" aria-hidden="true" />
              Previous
            </p>
            <p className="mt-1 font-heading text-xl text-ink group-hover:text-accent">
              {prevProject.shortTitle}
            </p>
          </Link>
        ) : (
          <div />
        )}

        {nextProject ? (
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group rounded-[6px] border border-line bg-surface p-4 text-left transition-colors hover:border-accent sm:text-right"
          >
            <p className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted uppercase">
              Next
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </p>
            <p className="mt-1 font-heading text-xl text-ink group-hover:text-accent">
              {nextProject.shortTitle}
            </p>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
