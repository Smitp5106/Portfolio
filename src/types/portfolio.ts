export type ProjectStatus =
  | "Active Development"
  | "Live Prototype"
  | "Completed"
  | "Research Framework"
  | "Concept";

export type ProjectCategory =
  | "AI/ML"
  | "Web Development"
  | "IoT & Embedded"
  | "Research"
  | "Software Engineering";

export interface ArchitectureNode {
  id: string;
  label: string;
  layer: "Input" | "Processing" | "Intelligence" | "Data" | "Interface" | "Safety";
  tech: string;
  summary: string;
  details: string[];
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  status: ProjectStatus;
  featured: boolean;
  categories: ProjectCategory[];
  year: string;
  techStack: string[];
  summary: string;
  overview: string;
  problemStatement: string;
  motivation: string;
  proposedSolution: string;
  features: string[];
  implementationNotes: string[];
  challenges: string[];
  learnings: string[];
  architecture: ArchitectureNode[];
  githubUrl?: string;
  secondaryGithubUrl?: string;
  liveUrl?: string;
  image?: {
    src: string;
    alt: string;
    caption: string;
  };
  disclaimer?: string;
}

export interface SmallProjectItem {
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  description: string;
  stack: string[];
  githubUrl?: string;
}

export interface SkillGroup {
  category: string;
  summary: string;
  items: { name: string; context?: string }[];
}

export interface CourseItem {
  code: string;
  name: string;
  credits: string;
  grade: string;
  note?: string;
}

export interface SemesterRecord {
  semester: number;
  term: string;
  creditsEarned: number;
  creditsTotal: number;
  sgpa: string;
  cgpa: string;
  backlogs: number;
  extraNote?: string;
  courses: CourseItem[];
}

export interface ResearchItem {
  id: string;
  title: string;
  status: "Active Research" | "Research Concept" | "Applied Exploration";
  domain: string;
  summary: string;
  highlights: string[];
  methods: string[];
  githubUrl?: string;
  relatedSlug?: string;
}

export interface GitHubRepoSummary {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  created_at: string;
  isCoursework?: boolean;
}

export interface GitHubProfileData {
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
  repos: GitHubRepoSummary[];
  fetchedAt: string;
  source: "live" | "snapshot";
}

export interface TimelineEntry {
  period: string;
  title: string;
  organization: string;
  category: "Academic" | "Project" | "Research" | "Hardware";
  description: string;
  href?: string;
}
