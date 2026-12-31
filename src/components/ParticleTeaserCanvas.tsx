"use client";

import { useEffect, useRef } from "react";

export function ParticleTeaserCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = (canvas.width = canvas.clientWidth || 500);
    let h = (canvas.height = canvas.clientHeight || 260);
    const pts = Array.from({ length: 64 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 1.4,
      vy: (Math.random() - 0.5) * 1.4,
    }));

    const ptr = { x: w / 2, y: h / 2, inside: false };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      ptr.x = e.clientX - r.left;
      ptr.y = e.clientY - r.top;
      ptr.inside = true;
    };
    const onLeave = () => {
      ptr.inside = false;
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    const ro = new ResizeObserver(() => {
      w = canvas.width = canvas.clientWidth || 500;
      h = canvas.height = canvas.clientHeight || 260;
    });
    ro.observe(canvas);

    let rafId = 0;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        if (ptr.inside) {
          const dx = p.x - ptr.x;
          const dy = p.y - ptr.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d < 120) {
            p.vx += (dx / d) * 0.45;
            p.vy += (dy / d) * 0.45;
          }
        }
        p.vx *= 0.97;
        p.vy *= 0.97;
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 78) {
            ctx.strokeStyle = `rgba(18, 17, 20, ${0.32 * (1 - d / 78)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = "#121114";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) rafId = window.requestAnimationFrame(draw);
    };
    draw();

    return () => {
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      ro.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="h-[220px] w-full cursor-crosshair border border-[#121114] bg-[#B7F34D] sm:h-[260px]"
      role="img"
      aria-label="Interactive particle constellation responding to cursor movement"
    />
  );
}
