import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-start justify-center px-5 py-20 sm:px-8">
      <p className="font-mono text-[12px] tracking-wider text-accent uppercase tabular-nums">
        Error 404
      </p>
      <h1 className="font-display mt-3 text-[clamp(2.5rem,5vw,4rem)] leading-[1.08] font-normal tracking-tight text-ink">
        This page could not be found.
      </h1>
      <p className="mt-4 max-w-[54ch] text-[16px] leading-relaxed text-ink-secondary">
        The route you requested does not exist or may have moved. Return home or browse the project case studies instead.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex h-11 items-center gap-2 rounded-[4px] bg-accent px-5 text-[14px] font-medium text-accent-ink hover:bg-accent-hover"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          Back home
        </Link>
        <Link
          href="/projects"
          className="inline-flex h-11 items-center gap-2 rounded-[4px] border border-line-strong bg-surface px-5 text-[14px] font-medium text-ink hover:border-accent hover:text-accent"
        >
          View projects
        </Link>
      </div>
    </div>
  );
}
