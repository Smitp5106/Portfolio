import Image from "next/image";
import { ArrowUpRight, GitFork, Github, Star } from "lucide-react";
import type { GitHubProfileData } from "@/types/portfolio";
import { summarizeLanguages } from "@/lib/github";
import { formatShortDate } from "@/lib/utils";

export function GitHubActivity({ data }: { data: GitHubProfileData }) {
  const mainRepos = data.repos.filter((r) => !r.isCoursework).slice(0, 6);
  const languages = summarizeLanguages(data.repos);

  return (
    <section aria-labelledby="github-heading" className="space-y-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex items-center gap-4">
          <Image
            src={data.avatar_url}
            alt={`${data.name ?? data.login} GitHub avatar`}
            width={48}
            height={48}
            className="h-12 w-12 shrink-0 object-cover"
          />
          <div>
            <h2
              id="github-heading"
              className="font-heading text-[clamp(1.75rem,3vw,2.35rem)] font-medium tracking-tight text-ink"
            >
              GitHub
            </h2>
            <p className="font-mono text-[12px] text-ink-muted">
              @{data.login} · {data.source === "live" ? "Live API" : "Verified snapshot"} · Since {formatShortDate(data.created_at)}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-8">
          <dl className="flex gap-6 text-[13px] tabular-nums">
            <div>
              <dt className="text-ink-muted">Repos</dt>
              <dd className="font-mono text-lg text-ink">{data.public_repos}</dd>
            </div>
            <div>
              <dt className="text-ink-muted">Followers</dt>
              <dd className="font-mono text-lg text-ink">{data.followers}</dd>
            </div>
            <div>
              <dt className="text-ink-muted">Following</dt>
              <dd className="font-mono text-lg text-ink">{data.following}</dd>
            </div>
          </dl>

          <a
            href={data.html_url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-2 rounded-[2px] border border-line-strong px-3.5 text-[13px] font-medium whitespace-nowrap text-ink transition-colors hover:border-ink"
          >
            <Github className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            Profile
          </a>
        </div>
      </div>

      {/* Ruled repository table — flat, zero nested card boxes */}
      <div className="divide-y divide-line border-t border-b border-line">
        {mainRepos.map((repo) => (
          <a
            key={repo.name}
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            className="group grid gap-2 py-4 transition-colors hover:bg-surface/60 md:grid-cols-[220px_1fr_auto] md:items-center md:gap-6 md:px-2"
          >
            <span className="font-mono text-[14px] font-medium text-ink group-hover:text-accent">
              {repo.name}
            </span>
            <span className="line-clamp-1 text-[13px] text-ink-secondary">
              {repo.description ?? "Public repository on GitHub."}
            </span>
            <span className="flex shrink-0 items-center gap-4 font-mono text-[11px] text-ink-muted tabular-nums">
              {repo.language ? <span className="w-20 md:text-right">{repo.language}</span> : null}
              <span className="inline-flex items-center gap-1">
                <Star className="h-3 w-3" aria-hidden="true" />
                {repo.stargazers_count}
              </span>
              <span className="inline-flex items-center gap-1">
                <GitFork className="h-3 w-3" aria-hidden="true" />
                {repo.forks_count}
              </span>
              <span className="hidden sm:inline">{formatShortDate(repo.pushed_at)}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted group-hover:text-accent" aria-hidden="true" />
            </span>
          </a>
        ))}
      </div>

      {languages.length > 0 ? (
        <p className="font-mono text-[12px] text-ink-muted">
          Languages across featured repos:{" "}
          {languages.map((item) => `${item.language} (${item.count})`).join(", ")}.
        </p>
      ) : null}
    </section>
  );
}
