"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const VERTEX_SHADER = `
  uniform float uTime;
  uniform float uAudio;
  uniform vec2 uPointer;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vNoise;

  void main() {
    vec3 p = position;
    float wave = sin(p.x * 2.6 + uTime * 1.4) * cos(p.y * 2.4 - uTime * 1.1) * sin(p.z * 2.2 + uTime * 0.9);
    float displace = (0.14 + uAudio * 0.36) * wave;
    p += normal * displace;
    p.xy += uPointer * 0.16 * length(p.xy);

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPos = -mvPos.xyz;
    vNoise = wave;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const FRAGMENT_SHADER = `
  uniform float uTime;
  uniform float uAudio;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vNoise;

  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewPos);
    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.4);

    // Liquid chrome + electric orange + deep purple studio reflection palette
    vec3 chromeDark = vec3(0.08, 0.07, 0.10);
    vec3 chromeLight = vec3(0.95, 0.93, 0.89);
    vec3 electricOrange = vec3(1.0, 0.34, 0.11);
    vec3 deepPurple = vec3(0.35, 0.21, 0.88);
    vec3 limeGlint = vec3(0.72, 0.95, 0.30);

    float spec = pow(max(dot(reflect(-normalize(vec3(2.0, 3.0, 2.5)), n), v), 0.0), 26.0);
    vec3 base = mix(chromeDark, chromeLight, smoothstep(-0.35, 0.75, n.y + vNoise * 0.35));
    vec3 irid = mix(deepPurple, electricOrange, smoothstep(-0.5, 0.5, sin(vNoise * 3.0 + uTime * 0.6)));

    vec3 color = mix(base, irid, fresnel * 0.88 + 0.12);
    color += limeGlint * smoothstep(0.62, 1.0, fresnel) * (0.28 + uAudio * 0.55);
    color += vec3(1.0) * spec * 0.85;

    gl_FragColor = vec4(color, 1.0);
  }
`;

/**
 * Full-screen interactive 3D liquid-chrome acoustic sculpture centerpiece.
 */
export function HeroInstallation3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 100);
    camera.position.set(0, 0.15, w < 640 ? 9.6 : 7.4);

    // Lights for satin/metallic orbiting objects
    scene.add(new THREE.AmbientLight(0xfff8ed, 1.25));
    const key = new THREE.DirectionalLight(0xfff4e6, 2.3);
    key.position.set(6, 7, 5);
    scene.add(key);
    const purpleRim = new THREE.PointLight(0x5a36e0, 22, 20);
    purpleRim.position.set(-5, 2.5, 3);
    scene.add(purpleRim);
    const orangeRim = new THREE.PointLight(0xff561b, 18, 20);
    orangeRim.position.set(5, -2.5, 3);
    scene.add(orangeRim);

    const world = new THREE.Group();
    scene.add(world);

    // 1. Central GLSL liquid-chrome acoustic sphere
    const blobGeo = new THREE.IcosahedronGeometry(1.42, 48);
    const blobUniforms = {
      uTime: { value: 0 },
      uAudio: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    };
    const blobMat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms: blobUniforms,
    });
    const blob = new THREE.Mesh(blobGeo, blobMat);
    world.add(blob);

    // 2. Twisted electric-orange sound ribbon (TorusKnot)
    const ribbonGeo = new THREE.TorusKnotGeometry(2.15, 0.085, 190, 20, 2, 3);
    const ribbonMat = new THREE.MeshStandardMaterial({
      color: 0xff561b,
      roughness: 0.28,
      metalness: 0.25,
    });
    const ribbon = new THREE.Mesh(ribbonGeo, ribbonMat);
    world.add(ribbon);

    // 3. Vinyl-inspired concentric charcoal & purple disc rings
    const ring1Geo = new THREE.TorusGeometry(2.85, 0.05, 18, 140);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0x16141a,
      roughness: 0.42,
      metalness: 0.55,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.4;
    world.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(3.15, 0.024, 16, 140);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x5a36e0,
      roughness: 0.3,
      metalness: 0.35,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.32;
    ring2.rotation.y = Math.PI * 0.2;
    world.add(ring2);

    // 4. Acoustic frequency orbital particles
    const particleCount = 180;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2;
      const radius = 3.25 + (Math.sin(i * 1.7) * 0.55 + Math.cos(i * 0.9) * 0.45);
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle * 3) * 1.15;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x5a36e0,
      size: 0.065,
      transparent: true,
      opacity: 0.72,
    });
    const particles = new THREE.Points(pGeo, pMat);
    world.add(particles);

    const targetPtr = new THREE.Vector2(0, 0);
    const onPointerMove = (e: PointerEvent) => {
      targetPtr.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetPtr.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const resize = () => {
      const nw = container.clientWidth || window.innerWidth;
      const nh = container.clientHeight || window.innerHeight;
      camera.aspect = nw / nh;
      camera.position.z = nw < 640 ? 9.6 : 7.4;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener("resize", resize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const tick = () => {
      const t = clock.getElapsedTime();
      const pulse = (Math.sin(t * 1.4) * 0.5 + 0.5) * 0.08;

      blobUniforms.uTime.value = t;
      blobUniforms.uAudio.value += (pulse - blobUniforms.uAudio.value) * 0.08;
      blobUniforms.uPointer.value.lerp(targetPtr, 0.06);

      world.rotation.y += (t * 0.16 + targetPtr.x * 0.45 - world.rotation.y) * 0.05;
      world.rotation.x += (-targetPtr.y * 0.25 + Math.sin(t * 0.3) * 0.12 - world.rotation.x) * 0.05;

      ribbon.rotation.z = t * 0.22;
      ribbon.scale.setScalar(1 + blobUniforms.uAudio.value * 0.12);
      ring1.rotation.z = -t * 0.18;
      ring2.rotation.z = t * 0.28;
      particles.rotation.y = -t * 0.14;

      renderer.render(scene, camera);
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
      blobGeo.dispose();
      blobMat.dispose();
      ribbonGeo.dispose();
      ribbonMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
