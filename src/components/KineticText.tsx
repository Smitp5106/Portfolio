"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Staggered character-by-character entrance with playful hover bounce.
 */
export function SplitHoverTitle({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const letters = Array.from(text);

  return (
    <span className={cn("inline-flex flex-wrap", className)} aria-label={text}>
      {letters.map((char, idx) => (
        <motion.span
          key={`${char}-${idx}`}
          aria-hidden="true"
          initial={{ y: "105%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: 0.56,
            delay: delay + idx * 0.032,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={{
            y: -10,
            rotate: idx % 2 === 0 ? -4 : 4,
            transition: { type: "spring", stiffness: 360, damping: 14 },
          }}
          className="inline-block will-change-transform"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

/**
 * Masked line reveal triggered smoothly on scroll.
 */
export function MaskedReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div className={cn("overflow-hidden", className)}>
      <motion.div
        initial={{ y: "100%", opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.62, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * GSAP ScrollTrigger horizontal parallax strip (no layout shift, transform only).
 */
export function KineticMarqueeStrip({
  items,
  className,
  reverse = false,
}: {
  items: string[];
  className?: string;
  reverse?: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const wrapper = wrapperRef.current;
    if (!track || !wrapper) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        track,
        { xPercent: reverse ? -18 : 0 },
        {
          xPercent: reverse ? 0 : -18,
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        }
      );
    }, wrapper);

    return () => ctx.revert();
  }, [reverse]);

  const repeated = [...items, ...items, ...items];

  return (
    <div
      ref={wrapperRef}
      className={cn("w-full overflow-hidden py-5 select-none", className)}
      aria-hidden="true"
    >
      <div
        ref={trackRef}
        className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform"
      >
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-8 font-display text-[clamp(1.6rem,4vw,3.4rem)] leading-none font-bold tracking-[-0.03em] uppercase"
          >
            <span>{item}</span>
            <span className="h-3 w-3 rounded-full bg-current opacity-55" />
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Scroll-linked vertical parallax image/composition wrapper.
 */
export function ParallaxLayer({
  children,
  className,
  speed = 48,
}: {
  children: ReactNode;
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
