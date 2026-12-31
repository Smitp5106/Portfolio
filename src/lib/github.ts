import { GITHUB_SNAPSHOT_REPOS, SITE_PROFILE } from "@/data/portfolio";
import type { GitHubProfileData, GitHubRepoSummary } from "@/types/portfolio";

const GITHUB_USER = SITE_PROFILE.githubUsername;
const COURSEWORK_PATTERN = /^(itue|24dcs)/i;

interface RawGitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  created_at: string;
  fork: boolean;
}

interface RawGitHubUser {
  login: string;
  name: string | null;
  html_url: string;
  avatar_url: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
  bio: string | null;
}

function getFallbackSnapshot(): GitHubProfileData {
  return {
    login: GITHUB_USER,
    name: SITE_PROFILE.name,
    html_url: SITE_PROFILE.githubUrl,
    avatar_url: SITE_PROFILE.githubAvatarLocal,
    public_repos: 11,
    followers: 6,
    following: 9,
    created_at: "2024-06-19T04:58:56Z",
    updated_at: "2026-12-31T14:23:41Z",
    bio: null,
    repos: GITHUB_SNAPSHOT_REPOS,
    fetchedAt: "2026-12-31T14:23:41Z",
    source: "snapshot",
  };
}

export async function fetchGitHubProfile(): Promise<GitHubProfileData> {
  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
      "User-Agent": "smit-patel-portfolio",
    };

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USER}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`, {
        headers,
        next: { revalidate: 3600 },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return getFallbackSnapshot();
    }

    const user = (await userRes.json()) as RawGitHubUser;
    const rawRepos = (await reposRes.json()) as RawGitHubRepo[];

    if (!Array.isArray(rawRepos)) {
      return getFallbackSnapshot();
    }

    const repos: GitHubRepoSummary[] = rawRepos
      .filter((r) => !r.fork)
      .map((r) => ({
        name: r.name,
        description: r.description,
        html_url: r.html_url,
        homepage: r.homepage && r.homepage.trim().length > 0 ? r.homepage : null,
        language: r.language,
        stargazers_count: r.stargazers_count,
        forks_count: r.forks_count,
        pushed_at: r.pushed_at,
        created_at: r.created_at,
        isCoursework: COURSEWORK_PATTERN.test(r.name),
      }))
      .sort((a, b) => new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime());

    return {
      login: user.login,
      name: user.name,
      html_url: user.html_url,
      avatar_url: user.avatar_url,
      public_repos: user.public_repos,
      followers: user.followers,
      following: user.following,
      created_at: user.created_at,
      updated_at: user.updated_at,
      bio: user.bio,
      repos,
      fetchedAt: new Date().toISOString(),
      source: "live",
    };
  } catch {
    return getFallbackSnapshot();
  }
}

export function summarizeLanguages(repos: GitHubRepoSummary[]): {
  language: string;
  count: number;
}[] {
  const counts = new Map<string, number>();
  for (const repo of repos) {
    if (!repo.language || repo.isCoursework) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([language, count]) => ({ language, count }))
    .sort((a, b) => b.count - a.count);
}
