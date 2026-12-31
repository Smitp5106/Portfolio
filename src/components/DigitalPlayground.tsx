"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const PALETTES = {
  orange: { name: "Orange", bg: "#121114", primary: "#FF561B", secondary: "#F3EEE4" },
  purple: { name: "Purple", bg: "#140F26", primary: "#8F6BFF", secondary: "#B7F34D" },
  lime: { name: "Acid Lime", bg: "#11160C", primary: "#B7F34D", secondary: "#FF561B" },
} as const;

type PaletteKey = keyof typeof PALETTES;

function ParticleFieldExperiment() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [palette, setPalette] = useState<PaletteKey>("orange");
  const [mode, setMode] = useState<"attract" | "repel">("repel");
  const [count, setCount] = useState(140);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const theme = PALETTES[palette];
    let w = (canvas.width = canvas.clientWidth || 720);
    let h = (canvas.height = canvas.clientHeight || 380);

    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 1.1,
      vy: (Math.random() - 0.5) * 1.1,
      r: 1.5 + (i % 3) * 1.1,
      alt: i % 4 === 0,
    }));

    const mouse = { x: w / 2, y: h / 2, active: false };
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    const ro = new ResizeObserver(() => {
      w = canvas.width = canvas.clientWidth || 720;
      h = canvas.height = canvas.clientHeight || 380;
    });
    ro.observe(canvas);

    let rafId = 0;
    const step = () => {
      ctx.fillStyle = `${theme.bg}28`;
      ctx.fillRect(0, 0, w, h);

      for (const p of particles) {
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < 160) {
            const force = ((160 - dist) / 160) * 0.55 * (mode === "attract" ? 1 : -1);
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        p.vx *= 0.96;
        p.vy *= 0.96;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        p.x = Math.max(0, Math.min(w, p.x));
        p.y = Math.max(0, Math.min(h, p.y));

        ctx.fillStyle = p.alt ? theme.secondary : theme.primary;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) rafId = window.requestAnimationFrame(step);
    };

    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, w, h);
    step();

    return () => {
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      ro.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [palette, mode, count]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] text-accent uppercase">EXP / 01</span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
            Generative Particle Field
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(["repel", "attract"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={cn(
                "cursor-pointer border border-line-strong px-3 py-1.5 font-mono text-[11px] uppercase transition-colors",
                mode === m ? "bg-accent text-[#121114]" : "bg-surface text-ink"
              )}
            >
              {m}
            </button>
          ))}
          {(Object.keys(PALETTES) as PaletteKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setPalette(key)}
              className={cn(
                "cursor-pointer border border-line-strong px-3 py-1.5 font-mono text-[11px] uppercase",
                palette === key ? "bg-ink text-canvas" : "bg-surface text-ink"
              )}
            >
              {PALETTES[key].name}
            </button>
          ))}
          <label className="ml-2 flex items-center gap-2 font-mono text-[11px] text-ink-secondary tabular-nums">
            <span>{count}</span>
            <input
              type="range"
              min={40}
              max={260}
              step={20}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              aria-label="Particle count"
              className="studio-range w-24"
            />
          </label>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        className="print-shadow h-[340px] w-full cursor-crosshair border border-line-strong sm:h-[400px]"
        role="img"
        aria-label="Interactive generative particle field canvas"
      />
    </div>
  );
}

const WAVE_VERT = `
  uniform float uTime;
  uniform float uFreq;
  uniform float uAudio;
  uniform vec2 uMouse;
  varying float vElev;

  void main() {
    vec3 p = position;
    float d = distance(uv, uMouse);
    float ripple = sin(d * (14.0 + uFreq * 12.0) - uTime * 3.0) * exp(-d * 2.6);
    float field = sin(p.x * (1.5 + uFreq * 2.0) + uTime) * cos(p.y * (1.5 + uFreq * 2.0) - uTime * 0.8);
    p.z += (field * 0.28 + ripple * 0.52) * (1.0 + uAudio * 1.4);
    vElev = p.z;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const WAVE_FRAG = `
  varying float vElev;
  void main() {
    vec3 low = vec3(0.08, 0.07, 0.12);
    vec3 mid = vec3(0.35, 0.21, 0.88);
    vec3 high = vec3(1.0, 0.34, 0.11);
    vec3 peak = vec3(0.72, 0.95, 0.30);

    float t = clamp((vElev + 0.5) / 1.1, 0.0, 1.0);
    vec3 col = mix(low, mid, smoothstep(0.0, 0.4, t));
    col = mix(col, high, smoothstep(0.35, 0.78, t));
    col = mix(col, peak, smoothstep(0.75, 1.0, t));
    gl_FragColor = vec4(col, 1.0);
  }
`;

function ShaderWaveExperiment() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [freq, setFreq] = useState(0.5);
  const freqRef = useRef(freq);

  useEffect(() => {
    freqRef.current = freq;
  }, [freq]);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true });
    } catch {
      return;
    }

    const w = el.clientWidth || 720;
    const h = el.clientHeight || 360;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x121114);
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 50);
    camera.position.set(0, -3.2, 3.8);
    camera.lookAt(0, 0, 0);

    const geo = new THREE.PlaneGeometry(7.2, 5.2, 96, 68);
    const uniforms = {
      uTime: { value: 0 },
      uFreq: { value: freqRef.current },
      uAudio: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    };
    const mat = new THREE.ShaderMaterial({
      vertexShader: WAVE_VERT,
      fragmentShader: WAVE_FRAG,
      uniforms,
      wireframe: true,
    });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      uniforms.uMouse.value.set(
        (e.clientX - r.left) / r.width,
        1 - (e.clientY - r.top) / r.height
      );
    };
    el.addEventListener("pointermove", onMove);

    const ro = new ResizeObserver(() => {
      const nw = el.clientWidth;
      const nh = el.clientHeight;
      if (nw === 0 || nh === 0) return;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    ro.observe(el);

    const clock = new THREE.Clock();
    let rafId = 0;

    const tick = () => {
      uniforms.uTime.value = clock.getElapsedTime();
      uniforms.uFreq.value = freqRef.current;
      uniforms.uAudio.value = (Math.sin(clock.getElapsedTime() * 1.1) * 0.5 + 0.5) * 0.14;
      renderer.render(scene, camera);
      if (!prefersReduced) rafId = window.requestAnimationFrame(tick);
    };
    tick();

    return () => {
      el.removeEventListener("pointermove", onMove);
      ro.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] text-purple uppercase">EXP / 02</span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
            GLSL Acoustic Wave Shader
          </h2>
        </div>

        <label className="flex items-center gap-3 font-mono text-[11px] text-ink-secondary uppercase tabular-nums">
          <span>Freq {freq.toFixed(2)}</span>
          <input
            type="range"
            min={0.1}
            max={1.4}
            step={0.05}
            value={freq}
            onChange={(e) => setFreq(Number(e.target.value))}
            aria-label="Wave frequency"
            className="studio-range w-32"
          />
        </label>
      </div>

      <div
        ref={hostRef}
        className="print-shadow h-[340px] w-full cursor-pointer overflow-hidden border border-line-strong sm:h-[400px]"
        role="img"
        aria-label="Interactive Three.js GLSL wireframe wave shader responding to mouse and audio"
      />
    </div>
  );
}

function KineticTypeExperiment() {
  const [word, setWord] = useState("FREQUENCY");
  const chars = Array.from(word || "SOUND");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] text-accent uppercase">EXP / 03</span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
            Kinetic Type Instrument
          </h2>
        </div>

        <input
          type="text"
          maxLength={14}
          value={word}
          onChange={(e) => setWord(e.target.value.toUpperCase())}
          aria-label="Type text to animate"
          placeholder="TYPE HERE"
          className="h-10 w-52 border border-line-strong bg-surface px-3 font-mono text-[13px] tracking-widest text-ink uppercase focus:border-accent focus:outline-none"
        />
      </div>

      <div className="print-shadow flex min-h-[220px] flex-wrap items-center justify-center border border-line-strong bg-[#121114] px-6 py-12 text-[#F3EEE4]">
        {chars.map((char, idx) => (
          <motion.span
            key={`${char}-${idx}`}
            whileHover={{
              y: -30,
              scale: 1.28,
              rotate: idx % 2 === 0 ? -9 : 9,
              color: idx % 3 === 0 ? "#FF561B" : idx % 3 === 1 ? "#B7F34D" : "#9B80FF",
              transition: { type: "spring", stiffness: 320, damping: 12 },
            }}
            className="inline-block cursor-pointer font-display text-[clamp(2.8rem,9vw,6.8rem)] leading-none font-bold tracking-[-0.04em] select-none"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

export function DigitalPlayground() {
  return (
    <div className="space-y-20">
      <ParticleFieldExperiment />
      <ShaderWaveExperiment />
      <KineticTypeExperiment />
    </div>
  );
}
