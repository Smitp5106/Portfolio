"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function EditorialCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 460, damping: 34, mass: 0.3 });
  const y = useSpring(rawY, { stiffness: 460, damping: 34, mass: 0.3 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      const tagged = target?.closest("[data-cursor]") as HTMLElement | null;
      setLabel(tagged?.dataset.cursor ?? null);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [rawX, rawY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed top-0 left-0 z-50 -translate-x-1/2 -translate-y-1/2"
    >
      {label ? (
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="rounded-full border border-[#121114] bg-[#B7F34D] px-3 py-1 font-mono text-[10px] font-medium tracking-wider text-[#121114] uppercase"
        >
          {label}
        </motion.div>
      ) : (
        <div className="h-2.5 w-2.5 rounded-full bg-accent opacity-80" />
      )}
    </motion.div>
  );
}
