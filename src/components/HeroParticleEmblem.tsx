"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface Particle {
  /** Posición base normalizada en [-1, 1] respecto al centro del lienzo */
  bx: number;
  by: number;
  /** Profundidad inicial dispersa en Z para la animación de convergencia */
  initZ: number;
  /** Brillo normalizado [0, 1] extraído del logotipo */
  lum: number;
  /** Semilla aleatoria para movimiento orgánico */
  seed: number;
  /** Radio base del punto halftone */
  baseSize: number;
  /** Proximidad al nexo central (entre "LE" y las raíces) para pulso de luz */
  nexusWeight: number;
  /** Color precalculado RGB según luminancia */
  r: number;
  g: number;
  b: number;
  /** Desplazamiento elástico actual por repulsión del cursor */
  ox: number;
  oy: number;
  oz: number;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

/** Mapea luminancia [0..1] a la rampa editorial oro antiguo -> oro metálico -> marfil luminoso */
function sampleGoldColor(lum: number): [number, number, number] {
  if (lum < 0.45) {
    const t = lum / 0.45;
    return [
      Math.round(lerp(150, 201, t)),
      Math.round(lerp(112, 162, t)),
      Math.round(lerp(38, 75, t)),
    ];
  }
  if (lum < 0.8) {
    const t = (lum - 0.45) / 0.35;
    return [
      Math.round(lerp(201, 236, t)),
      Math.round(lerp(162, 207, t)),
      Math.round(lerp(75, 130, t)),
    ];
  }
  const t = (lum - 0.8) / 0.2;
  return [
    Math.round(lerp(236, 255, t)),
    Math.round(lerp(207, 246, t)),
    Math.round(lerp(130, 218, t)),
  ];
}

/**
 * Escultura interactiva de partículas halftone inspirada en lmstudiocode.com,
 * generada muestreando directamente `/logo.png` (monograma dorado "LE" + raíces):
 * - Convergencia 3D en Z al cargar (~2.2s ease-out cúbico)
 * - Respiración sinusoidal continua y leve balanceo 3D
 * - Pulso luminoso en el nexo donde las letras "LE" nacen de las raíces
 * - Repulsión elástica radial al cursor e inclinación 3D (parallax)
 * - Pausa automática fuera de pantalla / pestaña oculta y soporte `prefers-reduced-motion`
 */
export function HeroParticleEmblem() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let cancelled = false;
    let rafId = 0;
    let isVisible = true;
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Estado de puntero (normalizado [-1, 1] respecto al centro)
    const pointer = {
      targetX: 0,
      targetY: 0,
      x: 0,
      y: 0,
      targetHover: 0,
      hover: 0,
    };

    // Reloj de animación y convergencia inicial
    let introProgress = prefersReducedMotion ? 1 : 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    const buildParticlesFromLogo = (img: HTMLImageElement) => {
      const sampleSize = window.innerWidth < 640 ? 96 : 124;
      const offscreen = document.createElement("canvas");
      offscreen.width = sampleSize;
      offscreen.height = sampleSize;
      const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
      if (!offCtx) return;

      offCtx.clearRect(0, 0, sampleSize, sampleSize);
      offCtx.drawImage(img, 0, 0, sampleSize, sampleSize);
      const { data } = offCtx.getImageData(0, 0, sampleSize, sampleSize);

      const list: Particle[] = [];
      const step = 1;

      for (let py = 0; py < sampleSize; py += step) {
        for (let px = 0; px < sampleSize; px += step) {
          const idx = (py * sampleSize + px) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const a = data[idx + 3];

          if (a < 40) continue;

          // Separar tonos dorados/cálidos del fondo azul marino (#111344)
          const warmth = (r * 0.62 + g * 0.45 - b * 0.52) / 255;
          const brightness = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
          const goldScore = Math.max(warmth, brightness - 0.28);

          if (goldScore < 0.14) continue;

          const lum = clamp((goldScore - 0.14) / 0.72, 0.08, 1);

          // Coordenadas normalizadas [-1, 1]
          const bx = (px / (sampleSize - 1)) * 2 - 1;
          const by = (py / (sampleSize - 1)) * 2 - 1;

          // Nexo central donde las letras "LE" conectan con las raíces (y ≈ 0.08)
          const dxNexus = bx;
          const dyNexus = by - 0.08;
          const distNexus = Math.sqrt(dxNexus * dxNexus + dyNexus * dyNexus);
          const nexusWeight = Math.exp(-(distNexus * distNexus) / 0.11);

          const seed = Math.random();
          const [cr, cg, cb] = sampleGoldColor(lum);

          list.push({
            bx,
            by,
            initZ: (seed - 0.5) * 2.1,
            lum,
            seed,
            baseSize: 0.7 + lum * 1.45,
            nexusWeight,
            r: cr,
            g: cg,
            b: cb,
            ox: 0,
            oy: 0,
            oz: 0,
          });
        }
      }

      // Añadir polvo estelar dorado sutil alrededor del emblema
      const dustCount = window.innerWidth < 640 ? 45 : 90;
      for (let i = 0; i < dustCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const radius = 0.85 + Math.random() * 0.55;
        const lum = 0.15 + Math.random() * 0.35;
        const [cr, cg, cb] = sampleGoldColor(lum);
        list.push({
          bx: Math.cos(angle) * radius,
          by: Math.sin(angle) * radius,
          initZ: (Math.random() - 0.5) * 2.4,
          lum,
          seed: Math.random(),
          baseSize: 0.55 + Math.random() * 0.75,
          nexusWeight: 0,
          r: cr,
          g: cg,
          b: cb,
          ox: 0,
          oy: 0,
          oz: 0,
        });
      }

      particles = list;
      setReady(true);
    };

    const renderFrame = (now: number) => {
      if (cancelled) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!prefersReducedMotion) {
        elapsed += dt;
        if (introProgress < 1) {
          introProgress = Math.min(1, introProgress + dt * 0.46);
        }
      }

      // Suavizado del puntero
      pointer.x = lerp(pointer.x, pointer.targetX, 0.08);
      pointer.y = lerp(pointer.y, pointer.targetY, 0.08);
      pointer.hover = lerp(pointer.hover, pointer.targetHover, 0.08);

      // Ease-out cúbico para convergencia inicial en Z
      const introEase = 1 - Math.pow(1 - introProgress, 3);
      const scatterFactor = 1 - introEase;

      // Pulso luminoso del nexo central (ciclo contemplativo ~7s)
      const pulse = prefersReducedMotion
        ? 0.55
        : 0.5 + 0.5 * Math.sin(elapsed * 0.9 - Math.PI / 2);

      // Inclinación 3D sutil por cursor + balanceo orgánico
      const swayY = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.35) * 0.055;
      const rotY = pointer.x * 0.24 * pointer.hover + swayY;
      const rotX = -pointer.y * 0.14 * pointer.hover;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.46;
      const emblemRadius = Math.min(width, height) * 0.4;
      const fov = 3.2;

      // Resplandor radial dorado pulsante detrás del nexo "LE" + raíces
      const glowRadius = emblemRadius * (0.48 + pulse * 0.16);
      const nexusScreenX = cx + pointer.x * 8 * pointer.hover;
      const nexusScreenY = cy + emblemRadius * 0.08 + pointer.y * 6 * pointer.hover;
      const radialGlow = ctx.createRadialGradient(
        nexusScreenX,
        nexusScreenY,
        0,
        nexusScreenX,
        nexusScreenY,
        glowRadius
      );
      const glowAlpha = (0.12 + pulse * 0.14) * introEase;
      radialGlow.addColorStop(0, `rgba(232, 202, 122, ${glowAlpha.toFixed(3)})`);
      radialGlow.addColorStop(0.5, `rgba(201, 162, 75, ${(glowAlpha * 0.38).toFixed(3)})`);
      radialGlow.addColorStop(1, "rgba(201, 162, 75, 0)");
      ctx.fillStyle = radialGlow;
      ctx.beginPath();
      ctx.arc(nexusScreenX, nexusScreenY, glowRadius, 0, Math.PI * 2);
      ctx.fill();

      // Dibujar cada punto halftone con perspectiva 3D, deriva y repulsión radial
      const pointerRadiusSq = 0.14;
      const scaleFactor = Math.max(0.75, width / 380);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Deriva orgánica sinusoidal en reposo
        const phase = p.seed * Math.PI * 2;
        const driftX = prefersReducedMotion
          ? 0
          : Math.sin(elapsed * 0.55 + phase) * 0.008;
        const driftY = prefersReducedMotion
          ? 0
          : Math.cos(elapsed * 0.48 + phase * 1.3) * 0.008;
        const driftZ = prefersReducedMotion
          ? 0
          : Math.sin(elapsed * 0.62 + phase * 0.7) * 0.025;

        // Repulsión elástica alrededor del cursor
        let targetOx = 0;
        let targetOy = 0;
        let targetOz = 0;

        if (!prefersReducedMotion && pointer.hover > 0.01) {
          const dx = p.bx - pointer.x;
          const dy = p.by - pointer.y;
          const dd = dx * dx + dy * dy;
          if (dd < pointerRadiusSq * 3.5) {
            const force = Math.exp(-dd / pointerRadiusSq) * pointer.hover;
            const invDist = 1 / (Math.sqrt(dd) + 0.045);
            targetOx = dx * invDist * force * 0.11;
            targetOy = dy * invDist * force * 0.11;
            targetOz = force * 0.28;
          }
        }

        p.ox = lerp(p.ox, targetOx, 0.12);
        p.oy = lerp(p.oy, targetOy, 0.12);
        p.oz = lerp(p.oz, targetOz, 0.12);

        // Posición 3D combinada + dispersión inicial de entrada
        const x0 = p.bx + driftX + p.ox + (p.seed - 0.5) * scatterFactor * 0.45;
        const y0 = p.by + driftY + p.oy + (0.5 - p.seed) * scatterFactor * 0.35;
        const z0 =
          driftZ + p.oz + p.initZ * scatterFactor - scatterFactor * 0.45;

        // Rotación 3D en Y y luego en X
        const x1 = x0 * cosY - z0 * sinY;
        const z1 = x0 * sinY + z0 * cosY;
        const y2 = y0 * cosX - z1 * sinX;
        const z2 = y0 * sinX + z1 * cosX;

        const perspective = fov / (fov - z2);
        const sx = cx + x1 * emblemRadius * perspective;
        const sy = cy + y2 * emblemRadius * perspective;

        const pulseBoost = p.nexusWeight * pulse * 0.32;
        const dotRadius =
          p.baseSize * scaleFactor * perspective * (1 + pulseBoost * 0.25);

        const alpha = clamp(
          (0.35 + p.lum * 0.65 + pulseBoost) * introEase,
          0,
          1
        );

        const rr = Math.min(255, Math.round(p.r + pulseBoost * 55));
        const gg = Math.min(255, Math.round(p.g + pulseBoost * 45));
        const bb = Math.min(255, Math.round(p.b + pulseBoost * 35));

        ctx.fillStyle = `rgba(${rr}, ${gg}, ${bb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, dotRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion && isVisible && !document.hidden) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const startLoop = () => {
      if (cancelled || prefersReducedMotion || !isVisible || document.hidden) {
        return;
      }
      window.cancelAnimationFrame(rafId);
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const emblemRadius = Math.min(rect.width, rect.height) * 0.4;
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.46;
      pointer.targetX = clamp((e.clientX - cx) / emblemRadius, -1.6, 1.6);
      pointer.targetY = clamp((e.clientY - cy) / emblemRadius, -1.6, 1.6);
      pointer.targetHover = 1;
    };

    const onPointerLeave = () => {
      pointer.targetHover = 0;
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(rafId);
      } else {
        startLoop();
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else {
          window.cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.05 }
    );

    const ro = new ResizeObserver(() => {
      resize();
      if (prefersReducedMotion && particles.length > 0) {
        renderFrame(performance.now());
      }
    });

    resize();
    io.observe(container);
    ro.observe(container);
    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    // Cargar logotipo oficial y generar campo de partículas
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (cancelled) return;
      buildParticlesFromLogo(img);
      if (prefersReducedMotion) {
        renderFrame(performance.now());
      } else {
        startLoop();
      }
    };
    img.src = "/logo.png";

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[4/5] w-full rounded-t-full rounded-b-2xl border border-gold/35 bg-[#0B0E2E] overflow-hidden shadow-editorial select-none cursor-crosshair"
    >
      {/* Textura sutil de puntos halftone en la esquina superior derecha (inspirado en lmstudiocode.com) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(rgba(201, 162, 75, 0.35) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 85% 15%, black 0%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 85% 15%, black 0%, transparent 72%)",
        }}
      />

      {/* Líneas arquitectónicas doradas finas en el fondo */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 500"
        fill="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
      >
        <path
          d="M28 484V205C28 110.007 105.007 33 200 33C294.993 33 372 110.007 372 205V484"
          stroke="#C9A24B"
          strokeWidth="0.9"
        />
        <line
          x1="200"
          y1="42"
          x2="200"
          y2="455"
          stroke="#C9A24B"
          strokeWidth="0.5"
          strokeDasharray="3 5"
          strokeOpacity="0.45"
        />
      </svg>

      {/* Fallback estático que se desvanece suavemente cuando el lienzo de partículas está listo */}
      <div
        aria-hidden={ready}
        className={`pointer-events-none absolute inset-0 flex items-center justify-center pb-8 transition-opacity duration-1000 ${
          ready ? "opacity-0" : "opacity-90"
        }`}
      >
        <Image
          src="/logo.png"
          alt="Emblema Iglesia Cristiana Linaje Escogido"
          width={210}
          height={210}
          priority
          className="rounded-full opacity-85"
        />
      </div>

      {/* Lienzo interactivo de partículas doradas 3D */}
      <canvas
        ref={canvasRef}
        aria-label="Animación interactiva de partículas formando el emblema dorado LE con raíces de Iglesia Cristiana Linaje Escogido"
        className={`relative z-10 block w-full h-full transition-opacity duration-700 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Destello/cruz sutil en el nexo central (guiño al crosshair de lmstudiocode.com) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[49.5%] z-20 -translate-x-1/2 -translate-y-1/2 text-[13px] font-light text-gold-soft/80 animate-pulse"
      >
        +
      </span>

      {/* Metadato superior minimalista dentro del arco (oculto en móvil para no saturar la curva superior) */}
      <div className="pointer-events-none hidden sm:flex absolute top-9 inset-x-0 z-20 flex-col items-center">
        <span className="text-[9px] font-semibold uppercase tracking-[0.28em] text-gold-soft/80">
          19.30° N — 99.07° W · TEZONCO
        </span>
      </div>

      {/* Pie editorial dentro del arco con cita bíblica e indicación sutil */}
      <div className="pointer-events-none absolute bottom-0 inset-x-0 z-20 bg-gradient-to-t from-[#080B24] via-[#0B0E2E]/90 to-transparent px-7 pb-6 pt-12 text-center">
        <p className="font-serif italic text-sm sm:text-[15px] text-ivory/90 leading-snug">
          “Mas vosotros sois linaje escogido, real sacerdocio, nación santa...”
        </p>
        <div className="mt-2.5 flex items-center justify-center gap-3 text-[9px] font-semibold uppercase tracking-[0.24em] text-gold-soft/80">
          <span>1 Pedro 2:9</span>
          <span className="h-1 w-1 rounded-full bg-gold/60" />
          <span className="hidden sm:inline">Mueve el cursor</span>
          <span className="sm:hidden">Raíces firmes</span>
        </div>
      </div>
    </div>
  );
}
