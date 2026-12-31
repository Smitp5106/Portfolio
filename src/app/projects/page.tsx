import type { Metadata } from "next";
import { ProjectShowcase } from "@/components/ProjectShowcase";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected AI/ML, research, web, and embedded IoT projects by Smit Patel, with clear distinction between active builds, live prototypes, and concepts.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-10 sm:py-20">
      <header className="mb-12 max-w-4xl">
        <h1 className="font-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.96] font-bold tracking-[-0.04em] text-ink">
          SELECTED WORKS <span className="text-accent">/</span> EXPERIMENTS.
        </h1>
        <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.68] text-ink-secondary">
          Filter by domain to explore implemented repositories alongside documented concepts. Every project states its real development status without fabricated metrics.
        </p>
      </header>

      <ProjectShowcase />
    </div>
  );
}
