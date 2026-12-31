import type { Metadata } from "next";
import { DigitalPlayground } from "@/components/DigitalPlayground";

export const metadata: Metadata = {
  title: "Experiments",
  description:
    "Interactive digital playground featuring a generative particle field, custom Three.js GLSL wave shader, and kinetic typography instrument.",
};

export default function ExperimentsPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-10 sm:py-20">
      <header className="mb-14 max-w-4xl border-b border-line-strong pb-10">
        <span className="inline-block border border-line-strong bg-lime px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#121114] uppercase">
          Digital Playground
        </span>
        <h1 className="font-display mt-4 text-[clamp(2.6rem,6vw,5rem)] leading-[0.94] font-extrabold tracking-[-0.04em] text-ink">
          EXPERIMENTS &amp; <span className="text-purple">TOYS</span>.
        </h1>
        <p className="mt-4 max-w-[60ch] text-[16px] leading-relaxed text-ink-secondary">
          Interactive canvas, WebGL GLSL shader, and kinetic typography sketches built to explore physics, sound reactivity, and expressive browser motion.
        </p>
      </header>

      <DigitalPlayground />
    </div>
  );
}
