"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function FrequencyLoader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    try {
      if (window.sessionStorage.getItem("freq-intro-seen") === "1") return;
      window.sessionStorage.setItem("freq-intro-seen", "1");
    } catch {
      return;
    }

    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 820);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#121114] p-6 text-[#F3EEE4] sm:p-10"
        >
          <div className="flex items-center justify-between font-mono text-[11px] tracking-widest uppercase">
            <span>FREQUENCY / 001</span>
            <span>SP®</span>
          </div>

          <div className="overflow-hidden">
            <motion.p
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2.8rem,10vw,8rem)] leading-[0.9] font-bold tracking-[-0.04em]"
            >
              SMIT <span className="text-[#FF561B]">PATEL</span>
            </motion.p>
          </div>

          <div className="flex items-center justify-between font-mono text-[11px] text-[#B8B2BF] uppercase">
            <span>AI · Code · Music</span>
            <span className="tabular-nums">DEPSTAR, CHARUSAT</span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
