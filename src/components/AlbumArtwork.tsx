import Image from "next/image";
import { cn } from "@/lib/utils";

interface AlbumArtworkProps {
  slug: string;
  index: string;
  title: string;
  year: string;
  variant?: "card" | "banner";
  className?: string;
}

const ARTWORK_MAP: Record<string, { src: string; alt: string }> = {
  khaata: {
    src: "/images/projects/khaata.jpg",
    alt: "Sculptural folded ledger paper woven with an electric orange acoustic ribbon representing Khaata",
  },
  "uncertain-grid-restoration": {
    src: "/images/projects/uncertain-grid-restoration.jpg",
    alt: "Suspended carbon-rod network lattice sculpture with an orange fault node representing Uncertain Grid Restoration",
  },
  "verix-ai": {
    src: "/images/projects/verix-ai.jpg",
    alt: "Glass optical prism splitting light into purple and orange geometric shadows representing VeriX AI",
  },
  cikitsa: {
    src: "/images/projects/cikitsa.jpg",
    alt: "Sculptural peach-orange ceramic lotus spiral representing Cikitsa unified health timeline",
  },
  "crash-sense": {
    src: "/images/projects/crash-sense.jpg",
    alt: "Matte-black machined aluminum gyroscopic ring suspended by an orange filament representing CrashSense",
  },
  "smart-agriculture": {
    src: "/images/projects/smart-agriculture.jpg",
    alt: "Terracotta pot cross-section with a matte-black soil sensor rod and lime leaf representing Smart Agriculture Monitoring",
  },
  drivemind: {
    src: "/images/projects/drivemind.jpg",
    alt: "Frosted glass lens inside concentric matte-black radial rings representing DriveMind",
  },
};

export function AlbumArtwork({
  slug,
  index,
  title,
  year,
  variant = "card",
  className,
}: AlbumArtworkProps) {
  const artwork = ARTWORK_MAP[slug] ?? ARTWORK_MAP.drivemind;

  return (
    <div
      data-cursor="OPEN"
      className={cn(
        "group/art relative overflow-hidden border border-line-strong bg-elevated",
        variant === "card" ? "aspect-[4/3]" : "aspect-[16/9] sm:aspect-[21/9]",
        className
      )}
    >
      <Image
        src={artwork.src}
        alt={artwork.alt}
        fill
        sizes={variant === "banner" ? "(max-width: 1200px) 100vw, 1152px" : "(max-width: 768px) 100vw, 600px"}
        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/art:scale-[1.035]"
      />

      {/* Tactile corner stamp */}
      <span className="absolute top-3 left-3 border border-[#121114] bg-[#F3EEE4] px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider text-[#121114] tabular-nums">
        {index} / {year}
      </span>

      <span className="sr-only">{title}</span>
    </div>
  );
}
