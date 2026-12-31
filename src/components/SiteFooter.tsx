import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { SITE_PROFILE } from "@/data/portfolio";

const FOOTER_LINKS = [
  { label: "Work", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Experiments", href: "/experiments" },
  { label: "Research", href: "/research" },
  { label: "Skills", href: "/skills" },
  { label: "Education", href: "/education" },
  { label: "Contact", href: "/contact" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-line-strong bg-[#121114] text-[#F3EEE4]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-widest text-[#B7F34D] uppercase">
              FREQUENCY / 001
            </p>
            <p className="font-display mt-2 text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] font-bold tracking-[-0.04em]">
              SMIT PATEL<span className="text-[#FF561B]">®</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
            {FOOTER_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[#BDB7C4] transition-colors hover:text-[#FF561B]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#F3EEE4]/15 pt-6 font-mono text-[11px] text-[#9992A3] sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">
            © {new Date().getFullYear()} {SITE_PROFILE.name} · DEPSTAR, CHARUSAT
          </p>
          <a
            href={SITE_PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[#F3EEE4] hover:text-[#FF561B]"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            github.com/{SITE_PROFILE.githubUsername}
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
