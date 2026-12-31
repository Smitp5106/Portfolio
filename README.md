# Smit Patel — Personal Portfolio (`FREQUENCY / 001`)

Personal developer portfolio for **Smit Patel**, Computer Science & Engineering student at DEPSTAR, CHARUSAT. Built with Next.js App Router, TypeScript, Tailwind CSS v4, Three.js, GSAP, and Framer Motion.

## Folder Structure

```text
├── public/
│   └── images/
│       ├── github-avatar.jpg
│       └── projects/            # Bespoke project artwork & dashboard preview
├── src/
│   ├── app/
│   │   ├── about/               # About & personal story
│   │   ├── contact/             # Contact page & validated form
│   │   ├── education/           # Verified academic record (Sem 1–4)
│   │   ├── experiments/         # Interactive Digital Playground (WebGL, particles, type)
│   │   ├── projects/            # Asymmetric exhibition gallery & [slug] case studies
│   │   ├── research/            # Research projects & conceptual explorations
│   │   ├── skills/              # Categorized technical skills
│   │   ├── globals.css          # Theme tokens & base styles
│   │   ├── icon.svg             # Monogram favicon
│   │   ├── layout.tsx           # Root shell, fonts, theme, overlays
│   │   ├── not-found.tsx        # Custom 404 page
│   │   ├── page.tsx             # Full-screen 3D hero & homepage
│   │   ├── robots.ts            # SEO robots config
│   │   └── sitemap.ts           # SEO sitemap
│   ├── components/              # Reusable UI, 3D scenes, motion & interaction modules
│   ├── data/
│   │   └── portfolio.ts         # Centralized verified portfolio data
│   ├── lib/
│   │   ├── assistant.ts         # Grounded Q&A responder
│   │   ├── contact.schema.ts    # Zod contact validation schema
│   │   ├── github.ts            # Live GitHub REST API fetcher + snapshot fallback
│   │   └── utils.ts             # Formatting & class helpers
│   └── types/
│       └── portfolio.ts         # Shared TypeScript interfaces
├── DESIGN.md                    # Design system tokens & rules
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

## Key Features

- Full-screen interactive **Three.js GLSL** liquid-chrome hero sculpture (`HeroInstallation3D`)
- **GSAP ScrollTrigger** kinetic marquee strip & **Framer Motion** reveal/parallax transitions
- Interactive **Digital Playground** (`/experiments`) with particle field, GLSL wave shader, and kinetic type instrument
- Asymmetric project gallery & dedicated case studies with **Interactive Architecture Explorer**:
  - **Khaata** (`Active Development`)
  - **Uncertain Grid Restoration** (`Research Framework`)
  - **VeriX AI** (`Live Prototype`)
  - **Cikitsa** (`Active Development`, collaborative team repo)
  - **CrashSense** (`Completed`)
  - **Smart Agriculture Monitoring** (`Completed`)
  - **DriveMind** (`Concept`)
- Live **GitHub API** integration for `Smitp5106` with hourly ISR revalidation
- `Ctrl + K` command palette, grounded portfolio assistant, light/dark theme toggle, and Zod-validated contact form

## Local Development

```bash
npm install
npm run dev
```

Verify types, lint, and production build:

```bash
npm run typecheck
npm run lint
npm run build
```

## Personalizing

Update editable placeholders (`email`, `linkedinUrl`, `resumePath`) and project details in `src/data/portfolio.ts`. Replace `public/images/github-avatar.jpg` anytime with a personal headshot.
