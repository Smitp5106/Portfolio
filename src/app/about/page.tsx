import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Github } from "lucide-react";
import { SITE_PROFILE, TIMELINE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, technical interests, and engineering approach of Smit Patel, Computer Science student at DEPSTAR, CHARUSAT.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <header className="max-w-4xl border-b border-line-strong pb-12">
        <h1 className="font-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.96] font-bold tracking-[-0.04em] text-ink">
          BEYOND THE <span className="text-purple">CODE</span>.
        </h1>
        <p className="mt-5 text-[17px] leading-[1.68] text-ink-secondary">
          {SITE_PROFILE.aboutLead}
        </p>
      </header>

      <div className="grid gap-14 py-14 lg:grid-cols-[1.4fr_0.9fr]">
        <article className="space-y-6 text-[16px] leading-[1.72] text-ink-secondary">
          {SITE_PROFILE.aboutParagraphs.map((paragraph) => (
            <p key={paragraph} className="max-w-[65ch]">
              {paragraph}
            </p>
          ))}

          <section className="pt-4">
            <h2 className="font-heading text-2xl tracking-tight text-ink">
              How I approach technical projects
            </h2>
            <div className="mt-4 divide-y divide-line border-t border-b border-line">
              <div className="py-4">
                <h3 className="text-[15px] font-semibold text-ink">
                  Start from real constraints
                </h3>
                <p className="mt-1 max-w-[62ch] text-[14px] leading-relaxed text-ink-secondary">
                  Whether designing an offline-first voice interface for kirana stores or handling 80% missing telemetry on a power feeder, the architecture follows real failure modes instead of idealized assumptions.
                </p>
              </div>
              <div className="py-4">
                <h3 className="text-[15px] font-semibold text-ink">
                  Keep AI honest and reviewable
                </h3>
                <p className="mt-1 max-w-[62ch] text-[14px] leading-relaxed text-ink-secondary">
                  Probabilistic outputs deserve explicit uncertainty bounds, source links, or human review gates before mutating ledgers, grid switches, or public credibility labels.
                </p>
              </div>
              <div className="py-4">
                <h3 className="text-[15px] font-semibold text-ink">
                  Build across the full stack
                </h3>
                <p className="mt-1 max-w-[62ch] text-[14px] leading-relaxed text-ink-secondary">
                  I enjoy crossing layers: wiring I2C sensors on microcontrollers, writing REST APIs backed by PostgreSQL or MongoDB, training PyTorch models, and crafting readable web and mobile interfaces.
                </p>
              </div>
            </div>
          </section>
        </article>

        <aside className="space-y-8">
          <div className="rounded-[8px] border border-line bg-surface p-6">
            <div className="flex items-center gap-4">
              <Image
                src={SITE_PROFILE.githubAvatarLocal}
                alt={`${SITE_PROFILE.name} GitHub avatar`}
                width={64}
                height={64}
                className="h-16 w-16 rounded-[6px] border border-line-strong object-cover"
              />
              <div>
                <p className="font-heading text-xl text-ink">{SITE_PROFILE.name}</p>
                <p className="text-[13px] text-ink-secondary">{SITE_PROFILE.university}</p>
                <p className="font-mono text-[11px] text-ink-muted">{SITE_PROFILE.cohort}</p>
              </div>
            </div>
            <p className="mt-4 border-t border-line pt-4 text-[13px] text-ink-secondary">
              Replace this GitHub artwork with a personal headshot anytime by updating{" "}
              <code className="rounded-[3px] bg-canvas px-1 py-0.5 font-mono text-[11px] text-ink">
                public/images/
              </code>{" "}
              and{" "}
              <code className="rounded-[3px] bg-canvas px-1 py-0.5 font-mono text-[11px] text-ink">
                SITE_PROFILE
              </code>
              .
            </p>
            <a
              href={SITE_PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-[4px] border border-line-strong bg-canvas text-[13px] font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <Github className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              github.com/{SITE_PROFILE.githubUsername}
            </a>
          </div>

          <div className="rounded-[8px] border border-line bg-surface p-6">
            <h2 className="font-heading text-xl text-ink">Personal interests</h2>
            <ul className="mt-3 space-y-2 text-[14px] text-ink-secondary">
              {SITE_PROFILE.personalInterests.map((interest) => (
                <li key={interest} className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  <span>{interest}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <section className="border-t border-line pt-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-normal tracking-tight text-ink">
            Journey & Milestones
          </h2>
          <Link
            href="/education"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-accent hover:text-accent-hover"
          >
            View academic record
            <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>

        <ol className="divide-y divide-line border-t border-b border-line">
          {TIMELINE.map((entry) => (
            <li
              key={`${entry.period}-${entry.title}`}
              className="grid gap-3 py-5 sm:grid-cols-[140px_1fr]"
            >
              <div className="font-mono text-[12px] text-ink-muted tabular-nums">
                <p>{entry.period}</p>
                <p className="mt-0.5 text-[11px] uppercase">{entry.category}</p>
              </div>
              <div>
                <h3 className="font-heading text-xl text-ink">
                  {entry.href ? (
                    <Link href={entry.href} className="hover:text-accent">
                      {entry.title}
                    </Link>
                  ) : (
                    entry.title
                  )}
                </h3>
                <p className="text-[13px] font-medium text-ink-secondary">
                  {entry.organization}
                </p>
                <p className="mt-1.5 max-w-[65ch] text-[14px] leading-relaxed text-ink-secondary">
                  {entry.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
