import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  IBM_Plex_Mono,
  Inter,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ReadingProgress } from "@/components/MotionPrimitives";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CommandPalette } from "@/components/CommandPalette";
import { PortfolioAssistant } from "@/components/PortfolioAssistant";
import { FrequencyLoader } from "@/components/FrequencyLoader";
import { EditorialCursor } from "@/components/EditorialCursor";
import { SITE_PROFILE } from "@/data/portfolio";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_PROFILE.name}® | AI/ML & Software Engineering`,
    template: `%s | ${SITE_PROFILE.name}®`,
  },
  description:
    "Experimental creative developer portfolio of Smit Patel. Computer Science student at DEPSTAR, CHARUSAT exploring AI, software engineering, and music.",
  openGraph: {
    type: "website",
    title: `${SITE_PROFILE.name}® | AI/ML & Software Engineering`,
    description: "I build things, explore ideas, and live through music.",
    siteName: SITE_PROFILE.name,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('freq-theme');
    var theme = (saved === 'dark' || saved === 'light') ? saved : 'light';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-canvas text-ink antialiased">
        <ThemeProvider>
          <div className="paper-texture" aria-hidden="true" />
          <FrequencyLoader />
          <EditorialCursor />
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <ReadingProgress />
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <SiteFooter />
          </div>
          <CommandPalette />
          <PortfolioAssistant />
        </ThemeProvider>
      </body>
    </html>
  );
}
