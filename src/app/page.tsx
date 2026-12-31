import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { AlbumArtwork } from "@/components/AlbumArtwork";
import { GitHubActivity } from "@/components/GitHubActivity";
import { HeroInstallation3D } from "@/components/HeroInstallation3D";
import {
  KineticMarqueeStrip,
  MaskedReveal,
  ParallaxLayer,
  SplitHoverTitle,
} from "@/components/KineticText";
import { MagneticButton } from "@/components/MagneticButton";
import { ParticleTeaserCanvas } from "@/components/ParticleTeaserCanvas";
import { StatusBadge } from "@/components/StatusBadge";
import { PROJECTS, SITE_PROFILE, SKILL_GROUPS, TIMELINE } from "@/data/portfolio";
import { fetchGitHubProfile } from "@/lib/github";

export const revalidate = 3600;

export default async function HomePage() {
  const githubData = await fetchGitHubProfile();
  const [khaata, gridRl, verix, cikitsa, crashSense, agri, drivemind] = PROJECTS;

  return (
    <div className="overflow-x-clip">
      {/* ACT I — FULL-SCREEN INTERACTIVE 3D ART INSTALLATION HERO */}
      <section className="relative flex min-h-[calc(100dvh-64px)] flex-col justify-between overflow-hidden border-b border-line-strong bg-canvas">
        {/* Live GLSL Liquid-Chrome + Orange Ribbon + Purple Vinyl 3D Centerpiece */}
        <HeroInstallation3D />

        {/* Top floating editorial labels */}
        <div className="relative z-10 flex w-full items-center justify-between px-5 pt-6 sm:px-10">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase">
            <span className="-rotate-2 border border-line-strong bg-lime px-2.5 py-0.5 font-medium text-[#121114]">
              FREQUENCY / 001
            </span>
            <span className="border border-line-strong bg-surface/90 px-2.5 py-0.5 text-ink">
              CREATIVE MIND · TECHNICAL SOUL
            </span>
          </div>
          <span className="hidden font-mono text-[11px] text-ink-muted uppercase tabular-nums sm:inline">
            DEPSTAR, CHARUSAT · {SITE_PROFILE.cgpa} CGPA
          </span>
        </div>

        {/* Center massive kinetic display type layered around the 3D sculpture */}
        <div className="relative z-10 flex flex-1 flex-col justify-between px-5 py-6 sm:px-10">
          <div className="overflow-hidden">
            <h1 className="font-display text-[clamp(3.6rem,15vw,13.5rem)] leading-[0.84] font-extrabold tracking-[-0.055em] text-ink mix-blend-normal">
              <SplitHoverTitle text="SMIT" />
            </h1>
          </div>

          <div className="flex flex-col items-end justify-end">
            <p className="font-display text-[clamp(3.6rem,15vw,13.5rem)] leading-[0.84] font-extrabold tracking-[-0.055em] text-accent">
              <SplitHoverTitle text="PATEL®" delay={0.18} />
            </p>
          </div>
        </div>

        {/* Bottom hero control bar */}
        <div className="relative z-10 flex flex-col gap-4 border-t border-line-strong/30 bg-canvas/75 px-5 py-5 backdrop-blur-[3px] sm:flex-row sm:items-end sm:justify-between sm:px-10">
          <p className="max-w-md text-[15px] leading-snug font-medium text-ink">
            I build things, love music, and explore AI. Computer Science student crafting software, research systems, and interactive experiences.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton>
              <Link
                href="/projects"
                className="print-shadow-sm inline-flex h-11 items-center gap-2 border border-line-strong bg-accent px-5 text-[14px] font-semibold whitespace-nowrap text-[#121114] transition-colors hover:bg-accent-hover"
              >
                Selected works
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link
                href="/experiments"
                className="inline-flex h-11 items-center gap-2 border border-line-strong bg-surface px-4 text-[14px] font-medium whitespace-nowrap text-ink hover:bg-lime hover:text-[#121114]"
              >
                Playground
              </Link>
            </MagneticButton>
            <a
              href="#exhibition"
              aria-label="Scroll to exhibition"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-surface text-ink transition-transform hover:translate-y-0.5"
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* ACT II — FULL-BLEED KINETIC SCROLL STRIP */}
      <div className="border-b border-line-strong bg-[#121114] text-[#B7F34D]">
        <KineticMarqueeStrip
          items={[
            "AI / ML",
            "CREATIVE CODE",
            "SOUND DESIGN",
            "THREE.JS",
            "VOICE SYSTEMS",
            "EMBEDDED IOT",
          ]}
        />
      </div>

      {/* ACT III — EXPERIMENTAL PROJECT EXHIBITION (each project has its own full-bleed color world!) */}
      <div id="exhibition">
        {/* 01 · KHAATA — Full-bleed warm cream / orange overlapping composition */}
        <section className="relative overflow-hidden border-b border-line-strong bg-[#F3EEE4] py-20 text-[#121114] sm:py-28">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-6 -left-6 font-display text-[clamp(5rem,20vw,18rem)] leading-none font-extrabold tracking-[-0.06em] text-[#FF561B]/12 select-none"
          >
            KHAATA
          </span>

          <div className="relative z-10 mx-auto grid max-w-[1400px] items-center gap-10 px-5 sm:px-10 lg:grid-cols-[1.2fr_0.8fr]">
            <ParallaxLayer speed={36}>
              <Link href={`/projects/${khaata.slug}`} className="block">
                <AlbumArtwork
                  slug={khaata.slug}
                  index={khaata.index}
                  title={khaata.shortTitle}
                  year={khaata.year}
                  variant="card"
                  className="print-shadow -rotate-1 transition-transform duration-300 hover:rotate-0"
                />
              </Link>
            </ParallaxLayer>

            <div className="space-y-5 lg:-ml-16 lg:bg-[#FBF8F2] lg:p-8 lg:border lg:border-[#121114]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] font-medium text-[#FF561B] uppercase">
                  Release 01
                </span>
                <StatusBadge status={khaata.status} />
              </div>
              <MaskedReveal>
                <h2 className="font-display text-[clamp(2.6rem,5.4vw,4.4rem)] leading-[0.94] font-bold tracking-[-0.04em]">
                  KHAATA.
                </h2>
              </MaskedReveal>
              <p className="text-[16px] leading-relaxed text-[#48434E]">
                {khaata.summary}
              </p>
              <p className="font-mono text-[11px] text-[#5F5966] uppercase">
                {khaata.techStack.join(" · ")}
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href={`/projects/${khaata.slug}`}
                  className="inline-flex h-11 items-center gap-2 border border-[#121114] bg-[#FF561B] px-5 text-[14px] font-semibold text-[#121114] hover:bg-[#e0440e]"
                >
                  Open case study <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {khaata.githubUrl ? (
                  <a
                    href={khaata.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 items-center gap-2 border border-[#121114] px-4 font-mono text-[12px] text-[#121114] hover:bg-[#121114] hover:text-[#F3EEE4]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" /> Repo
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </section>

        {/* 02 · UNCERTAIN GRID RESTORATION — Full-bleed obsidian research diptych */}
        <section className="relative overflow-hidden border-b border-line-strong bg-[#121114] py-20 text-[#F3EEE4] sm:py-28">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="inline-block border border-[#B7F34D] px-2.5 py-0.5 font-mono text-[10px] text-[#B7F34D] uppercase">
                  Release 02 · Research Framework
                </span>
                <MaskedReveal>
                  <h2 className="font-display mt-3 text-[clamp(2.3rem,5.4vw,4.5rem)] leading-[0.94] font-bold tracking-[-0.04em]">
                    UNCERTAIN GRID <span className="text-[#FF561B]">RESTORATION.</span>
                  </h2>
                </MaskedReveal>
              </div>
              <Link
                href={`/projects/${gridRl.slug}`}
                className="inline-flex h-11 shrink-0 items-center gap-2 border border-[#F3EEE4] px-5 text-[14px] font-medium text-[#F3EEE4] hover:bg-[#B7F34D] hover:border-[#B7F34D] hover:text-[#121114]"
              >
                Inspect architecture <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
              <ParallaxLayer speed={28}>
                <Link href={`/projects/${gridRl.slug}`} className="block">
                  <AlbumArtwork
                    slug={gridRl.slug}
                    index={gridRl.index}
                    title={gridRl.shortTitle}
                    year={gridRl.year}
                    variant="card"
                  />
                </Link>
              </ParallaxLayer>

              <div className="space-y-5">
                <figure className="overflow-hidden border border-[#F3EEE4]/25 bg-[#1B191F] lg:-ml-14 lg:rotate-1">
                  <Image
                    src="/images/projects/grid-restoration.png"
                    alt="Real OpenDSS IEEE 33-bus dashboard output"
                    width={1600}
                    height={1000}
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                  <figcaption className="border-t border-[#F3EEE4]/15 px-4 py-2 font-mono text-[11px] text-[#9992A3]">
                    Actual OpenDSS IEEE 33-bus restoration dashboard output
                  </figcaption>
                </figure>
                <p className="max-w-[60ch] text-[15px] leading-relaxed text-[#BDB7C4]">
                  {gridRl.summary}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 03 · VERIX AI — Full-bleed electric purple glitch-poster band */}
        <section className="relative overflow-hidden border-b border-line-strong bg-[#5A36E0] py-20 text-[#F3EEE4] sm:py-28">
          <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 sm:px-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="border border-[#F3EEE4]/40 bg-[#121114] px-2.5 py-0.5 font-mono text-[10px] text-[#B7F34D] uppercase">
                  Release 03 · Live Prototype
                </span>
              </div>

              <div className="relative leading-[0.9]">
                <p aria-hidden="true" className="font-display translate-x-1 translate-y-1 text-[clamp(3.2rem,8vw,6.8rem)] font-extrabold tracking-[-0.05em] text-[#FF561B]/65">
                  VERIX AI
                </p>
                <h2 className="font-display absolute inset-0 text-[clamp(3.2rem,8vw,6.8rem)] font-extrabold tracking-[-0.05em] text-[#F3EEE4]">
                  VERIX AI
                </h2>
              </div>

              <p className="max-w-[52ch] text-[16px] leading-relaxed text-[#F3EEE4]/90">
                {verix.summary}
              </p>
              <p className="font-mono text-[11px] text-[#E6E0FF] uppercase">
                {verix.techStack.slice(0, 7).join(" · ")}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={`/projects/${verix.slug}`}
                  className="inline-flex h-11 items-center gap-2 border border-[#121114] bg-[#B7F34D] px-5 text-[14px] font-semibold text-[#121114]"
                >
                  Case study <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {verix.liveUrl ? (
                  <a
                    href={verix.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 items-center gap-2 border border-[#F3EEE4] px-5 text-[14px] font-medium text-[#F3EEE4] hover:bg-[#121114]"
                  >
                    Open live app <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>

            <ParallaxLayer speed={-30}>
              <Link href={`/projects/${verix.slug}`} className="block">
                <AlbumArtwork
                  slug={verix.slug}
                  index={verix.index}
                  title={verix.shortTitle}
                  year={verix.year}
                  variant="card"
                  className="rotate-2 border-[#121114] shadow-[10px_10px_0_#121114] transition-transform duration-300 hover:rotate-0"
                />
              </Link>
            </ParallaxLayer>
          </div>
        </section>

        {/* 04 · CIKITSA — Full-bleed warm parchment collaborative monograph */}
        <section className="relative overflow-hidden border-b border-line-strong bg-[#EDE3D2] py-20 text-[#121114] sm:py-28">
          <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 sm:px-10 lg:grid-cols-[1.1fr_0.9fr]">
            <Link href={`/projects/${cikitsa.slug}`} className="block">
              <AlbumArtwork
                slug={cikitsa.slug}
                index={cikitsa.index}
                title={cikitsa.shortTitle}
                year={cikitsa.year}
                variant="banner"
                className="print-shadow"
              />
            </Link>

            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] text-[#5A36E0] uppercase">
                  Release 04 · Team Repo
                </span>
                <StatusBadge status={cikitsa.status} />
              </div>
              <h2 className="font-display text-[clamp(2.6rem,5.4vw,4.5rem)] leading-[0.94] font-bold tracking-[-0.04em]">
                CIKITSA.
              </h2>
              <p className="text-[16px] leading-relaxed text-[#48434E]">
                {cikitsa.summary}
              </p>
              <p className="font-mono text-[11px] text-[#5F5966]">
                Collaborator repo: github.com/harshilpatel05/cikitsa
              </p>
              <Link
                href={`/projects/${cikitsa.slug}`}
                className="inline-flex h-11 items-center gap-2 border border-[#121114] bg-[#121114] px-5 text-[14px] font-semibold text-[#F3EEE4] hover:bg-[#FF561B] hover:text-[#121114]"
              >
                Explore contributions <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* 05 · 06 · 07 — Asymmetric Staggered Exhibition Trio */}
        <section className="border-b border-line-strong bg-canvas py-20 sm:py-28">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-[clamp(2rem,4.5vw,3.6rem)] leading-[0.96] font-bold tracking-[-0.035em] text-ink">
                MORE RELEASES<span className="text-accent">.</span>
              </h2>
              <Link
                href="/projects"
                className="font-mono text-[12px] font-medium text-ink underline decoration-accent underline-offset-4 hover:text-accent"
              >
                Open full gallery ({PROJECTS.length})
              </Link>
            </div>

            <div className="grid gap-10 md:grid-cols-[1.15fr_0.9fr_0.95fr] md:items-start">
              {[crashSense, agri, drivemind].map((proj, idx) => (
                <article
                  key={proj.slug}
                  className={idx === 1 ? "space-y-4 md:mt-16" : idx === 2 ? "space-y-4 md:mt-6" : "space-y-4"}
                >
                  <Link href={`/projects/${proj.slug}`} className="block">
                    <AlbumArtwork
                      slug={proj.slug}
                      index={proj.index}
                      title={proj.shortTitle}
                      year={proj.year}
                      variant="card"
                      className="print-shadow-sm"
                    />
                  </Link>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                      <Link href={`/projects/${proj.slug}`} className="hover:text-accent">
                        {proj.shortTitle}
                      </Link>
                    </h3>
                    <StatusBadge status={proj.status} />
                  </div>
                  <p className="text-[14px] leading-relaxed text-ink-secondary">
                    {proj.subtitle}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ACT V — FULL-BLEED ACID-LIME DIGITAL PLAYGROUND */}
      <section className="border-b border-line-strong bg-[#B7F34D] py-16 text-[#121114] sm:py-24">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 sm:px-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5">
            <span className="font-mono text-[11px] font-medium uppercase">
              Experiments · Interactive Lab
            </span>
            <h2 className="font-display text-[clamp(2.3rem,5vw,4.2rem)] leading-[0.94] font-bold tracking-[-0.04em]">
              DIGITAL
              <br />
              PLAYGROUND.
            </h2>
            <p className="max-w-[46ch] text-[15px] leading-relaxed text-[#121114]/85">
              Move your cursor over the field. Open the full lab for generative particle systems, a custom Three.js GLSL wave shader, and a kinetic typography instrument.
            </p>
            <Link
              href="/experiments"
              className="inline-flex h-12 items-center gap-2 border border-[#121114] bg-[#121114] px-6 text-[14px] font-semibold text-[#B7F34D] hover:bg-[#5A36E0] hover:text-[#F3EEE4]"
            >
              Launch playground <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ParticleTeaserCanvas />
        </div>
      </section>

      {/* ACT VI — BEYOND THE CODE (Editorial Collage) */}
      <section className="border-b border-line-strong bg-canvas py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-6">
              <h2 className="font-display text-[clamp(2.8rem,6.6vw,5.6rem)] leading-[0.9] font-extrabold tracking-[-0.045em] text-ink">
                BEYOND
                <br />
                THE <span className="text-purple">CODE</span>.
              </h2>
              <p className="max-w-[58ch] text-[17px] leading-[1.68] text-ink-secondary">
                {SITE_PROFILE.aboutLead}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                {[
                  { label: "AI / ML", cls: "bg-[#121114] text-[#F3EEE4] -rotate-2" },
                  { label: "MUSIC", cls: "bg-[#FF561B] text-[#121114] rotate-2" },
                  { label: "GARBA & DANCE", cls: "bg-[#5A36E0] text-[#F3EEE4] -rotate-1" },
                  { label: "SWIMMING", cls: "bg-[#B7F34D] text-[#121114] rotate-1" },
                  { label: "CHARUSAT", cls: "bg-surface text-ink -rotate-1" },
                ].map((tag) => (
                  <span
                    key={tag.label}
                    className={`border border-line-strong px-3.5 py-1.5 font-mono text-[12px] font-medium uppercase ${tag.cls}`}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 pt-2 font-mono text-[12px] font-medium text-ink underline decoration-accent underline-offset-4 hover:text-accent"
              >
                Read full story <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="relative flex justify-center">
              <div className="print-shadow relative w-full max-w-sm -rotate-2 overflow-hidden border border-line-strong bg-surface p-3 transition-transform duration-300 hover:rotate-0">
                <Image
                  src={SITE_PROFILE.githubAvatarLocal}
                  alt={`${SITE_PROFILE.name} artwork`}
                  width={480}
                  height={480}
                  className="aspect-square w-full object-cover"
                />
                <div className="flex items-center justify-between pt-3 font-mono text-[11px] text-ink-muted uppercase">
                  <span>{SITE_PROFILE.name}</span>
                  <span>Gujarat, IN</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACT VII — STACK, TIMELINE & LIVE GITHUB */}
      <section className="border-b border-line-strong bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-[1400px] space-y-20 px-5 sm:px-10">
          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <div className="mb-6 flex items-baseline justify-between gap-4">
                <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  TOOLS OF THE TRADE.
                </h2>
                <Link href="/skills" className="font-mono text-[11px] text-ink-muted hover:text-accent uppercase">
                  All
                </Link>
              </div>
              <div className="divide-y divide-line border-t border-b border-line-strong">
                {SKILL_GROUPS.slice(0, 5).map((g) => (
                  <div key={g.category} className="grid gap-1 py-4 sm:grid-cols-[150px_1fr] sm:gap-4">
                    <h3 className="font-heading text-[14px] font-semibold text-ink">{g.category}</h3>
                    <p className="font-mono text-[12px] leading-relaxed text-ink-secondary">
                      {g.items.map((i) => i.name).join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-6 flex items-baseline justify-between gap-4">
                <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  TIMELINE.
                </h2>
                <Link href="/education" className="font-mono text-[11px] text-ink-muted hover:text-accent uppercase">
                  Grades
                </Link>
              </div>
              <ol className="divide-y divide-line border-t border-b border-line-strong">
                {TIMELINE.slice(0, 5).map((e) => (
                  <li key={`${e.period}-${e.title}`} className="grid gap-1 py-4 sm:grid-cols-[112px_1fr] sm:gap-4">
                    <span className="font-mono text-[12px] text-accent tabular-nums">{e.period}</span>
                    <div>
                      <h3 className="font-heading text-[15px] font-semibold text-ink">
                        {e.href ? <Link href={e.href} className="hover:text-accent">{e.title}</Link> : e.title}
                      </h3>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-ink-secondary">{e.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <GitHubActivity data={githubData} />
        </div>
      </section>

      {/* ACT VIII — FULL-BLEED ELECTRIC ORANGE CONTACT FINALE */}
      <section className="bg-[#FF561B] py-20 text-[#121114] sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="font-display max-w-4xl text-[clamp(2.8rem,7.2vw,6.2rem)] leading-[0.92] font-extrabold tracking-[-0.045em]">
              LET&apos;S MAKE SOMETHING INTERESTING.
            </h2>
            <MagneticButton>
              <Link
                href="/contact"
                className="inline-flex h-16 shrink-0 items-center gap-3 border-2 border-[#121114] bg-[#121114] px-8 text-[16px] font-semibold whitespace-nowrap text-[#F3EEE4] transition-colors hover:bg-[#F3EEE4] hover:text-[#121114]"
              >
                Say hello
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
