import type { Metadata } from "next";
import { ArrowUpRight, FileText, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { SITE_PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with Smit Patel for AI/ML internships, software engineering roles, and research collaborations.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <header className="max-w-4xl border-b border-line-strong pb-10">
        <h1 className="font-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.96] font-bold tracking-[-0.04em] text-ink">
          LET&apos;S MAKE SOMETHING <span className="text-accent">INTERESTING</span>.
        </h1>
        <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.68] text-ink-secondary">
          {SITE_PROFILE.availability}. Reach out via GitHub or prepare a structured message below.
        </p>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-[0.85fr_1.35fr]">
        <aside className="space-y-4">
          <div className="rounded-[8px] border border-line bg-surface p-6">
            <h2 className="font-heading text-xl text-ink">Direct links</h2>
            <ul className="mt-4 space-y-3 text-[14px]">
              <li>
                <a
                  href={SITE_PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-[4px] border border-line bg-canvas px-3.5 py-2.5 text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Github className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                    GitHub (@{SITE_PROFILE.githubUsername})
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>

              <li>
                {SITE_PROFILE.linkedinUrl ? (
                  <a
                    href={SITE_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-[4px] border border-line bg-canvas px-3.5 py-2.5 text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Linkedin className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                      LinkedIn
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <div className="flex items-center justify-between rounded-[4px] border border-dashed border-line-strong px-3.5 py-2.5 text-ink-muted">
                    <span className="inline-flex items-center gap-2.5">
                      <Linkedin className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                      LinkedIn URL (add in portfolio.ts)
                    </span>
                  </div>
                )}
              </li>

              <li>
                {SITE_PROFILE.email ? (
                  <a
                    href={`mailto:${SITE_PROFILE.email}`}
                    className="flex items-center justify-between rounded-[4px] border border-line bg-canvas px-3.5 py-2.5 text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Mail className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                      {SITE_PROFILE.email}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <div className="flex items-center justify-between rounded-[4px] border border-dashed border-line-strong px-3.5 py-2.5 text-ink-muted">
                    <span className="inline-flex items-center gap-2.5">
                      <Mail className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                      Email address (add in portfolio.ts)
                    </span>
                  </div>
                )}
              </li>

              <li>
                {SITE_PROFILE.resumePath ? (
                  <a
                    href={SITE_PROFILE.resumePath}
                    download
                    className="flex items-center justify-between rounded-[4px] border border-line bg-canvas px-3.5 py-2.5 text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <FileText className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                      Download Resume (PDF)
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <div className="flex items-center justify-between rounded-[4px] border border-dashed border-line-strong px-3.5 py-2.5 text-ink-muted">
                    <span className="inline-flex items-center gap-2.5">
                      <FileText className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                      Resume PDF (add in public/)
                    </span>
                  </div>
                )}
              </li>
            </ul>

            <p className="mt-5 flex items-center gap-2 border-t border-line pt-4 text-[13px] text-ink-secondary">
              <MapPin className="h-4 w-4 text-accent" strokeWidth={1.6} aria-hidden="true" />
              {SITE_PROFILE.location} · {SITE_PROFILE.university}
            </p>
          </div>
        </aside>

        <ContactForm />
      </div>
    </div>
  );
}
