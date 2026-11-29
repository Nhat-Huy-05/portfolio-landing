"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

// ─────────────────────────────────────────────────────────────────────────────
// EmberCanvas — Shared atmospheric particle canvas for section backgrounds.
//
// Renders drifting ember motes at low density behind foreground content.
// Visual quality matches HeroAtmosphere: three size tiers, four-color palette,
// fade-in/out life cycle, and warm glow on prominent particles.
//
// Intentional differences from Hero:
//  • Lower particle count (8–10 vs 28)
//  • Prominent-tier capped at 1–2 particles per canvas
//  • Canvas opacity 0.85 (slightly lower than Hero's 0.90)
//  • IntersectionObserver gating: RAF pauses when section is off-screen
//  • Desktop-only: returns null on viewports < 768px
// ─────────────────────────────────────────────────────────────────────────────

type EmberTier = "small" | "main" | "prominent";

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  life: number;
  maxLife: number;
  phase: number;
  pulsePhase: number;
  tier: EmberTier;
  colorRgb: string;
}

// ── Colour palette ───────────────────────────────────────────────────────────
// Same four stops as HeroAtmosphere. colorBias shifts relative weights.
type ColorBias = "gold" | "amber" | "archive" | "beacon";

function buildPalette(bias: ColorBias): Array<{ rgb: string; weight: number }> {
  // Base: Antique Gold 40%, Amber 30%, Muted Orange 20%, Parchment Ash 10%
  switch (bias) {
    case "gold":    return [
      { rgb: "198,162,98",  weight: 0.50 },
      { rgb: "200,130,55",  weight: 0.25 },
      { rgb: "185,105,45",  weight: 0.15 },
      { rgb: "185,172,148", weight: 0.10 },
    ];
    case "amber":   return [
      { rgb: "198,162,98",  weight: 0.25 },
      { rgb: "200,130,55",  weight: 0.40 },
      { rgb: "185,105,45",  weight: 0.28 },
      { rgb: "185,172,148", weight: 0.07 },
    ];
    case "archive": return [
      { rgb: "198,162,98",  weight: 0.45 },
      { rgb: "200,130,55",  weight: 0.20 },
      { rgb: "185,105,45",  weight: 0.10 },
      { rgb: "185,172,148", weight: 0.25 },
    ];
    case "beacon":  return [
      { rgb: "198,162,98",  weight: 0.55 },
      { rgb: "200,130,55",  weight: 0.22 },
      { rgb: "185,105,45",  weight: 0.10 },
      { rgb: "185,172,148", weight: 0.13 },
    ];
  }
}

function pickColor(palette: Array<{ rgb: string; weight: number }>): string {
  const r = Math.random();
  let acc = 0;
  for (const stop of palette) {
    acc += stop.weight;
    if (r < acc) return stop.rgb;
  }
  return palette[0].rgb;
}

// ── Tier assignment ──────────────────────────────────────────────────────────
// 50% small, 38% main, 12% prominent — same ratios as Hero.
// Caller enforces the prominent-tier cap after bulk creation.
function pickTier(): EmberTier {
  const r = Math.random();
  if (r < 0.50) return "small";
  if (r < 0.88) return "main";
  return "prominent";
}

function tierProps(tier: EmberTier): { radius: number; baseAlpha: number } {
  switch (tier) {
    case "small":     return { radius: 1.0 + Math.random() * 1.0, baseAlpha: 0.40 + Math.random() * 0.20 };
    case "main":      return { radius: 2.0 + Math.random() * 1.0, baseAlpha: 0.55 + Math.random() * 0.20 };
    case "prominent": return { radius: 3.0 + Math.random() * 1.0, baseAlpha: 0.65 + Math.random() * 0.20 };
  }
}

// ── Life-curve envelope ──────────────────────────────────────────────────────
// Fade-in first 12%, full 12–80%, fade-out last 20%.
function lifeCurve(life: number): number {
  if (life < 0.12) return life / 0.12;
  if (life < 0.80) return 1.0;
  return 1.0 - (life - 0.80) / 0.20;
}

// ── Single ember factory ─────────────────────────────────────────────────────
function createEmber(
  w: number,
  h: number,
  palette: Array<{ rgb: string; weight: number }>,
  randomLife = true,
  forceTier?: EmberTier,
): Ember {
  const tier = forceTier ?? pickTier();
  const { radius, baseAlpha } = tierProps(tier);
  const maxLife = 200 + Math.random() * 280; // ~3–8 s at 60fps
  const speedMult = tier === "prominent" ? 0.75 : 1.0;
  return {
    x: Math.random() * w,
    // Always spawn within the visible canvas area, then fade in via life curve.
    // Spawning below the viewport (h + offset) causes particles to spend
    // 30–100 s off-screen before becoming visible — the lifecycle bug.
    y: Math.random() * h,
    vx: (Math.random() - 0.4) * 0.22,
    vy: -(0.18 + Math.random() * 0.28) * speedMult,
    radius,
    baseAlpha,
    life: randomLife ? Math.random() : 0,
    maxLife,
    phase: Math.random() * Math.PI * 2,
    pulsePhase: Math.random() * Math.PI * 2,
    tier,
    colorRgb: pickColor(palette),
  };
}

// ── Bulk creation with prominent-tier cap ───────────────────────────────────
function createEmbers(
  w: number,
  h: number,
  count: number,
  prominentCap: number,
  palette: Array<{ rgb: string; weight: number }>,
): Ember[] {
  const embers: Ember[] = [];
  let prominentCount = 0;

  for (let i = 0; i < count; i++) {
    // Assign raw tier first, then cap
    let tier = pickTier();
    if (tier === "prominent") {
      if (prominentCount >= prominentCap) {
        tier = "main"; // demote to main when cap is reached
      } else {
        prominentCount++;
      }
    }
    embers.push(createEmber(w, h, palette, true, tier));
  }

  return embers;
}

// ── Component ────────────────────────────────────────────────────────────────
export interface EmberCanvasProps {
  /** Number of particles on desktop. Component returns null on mobile (< 768px). */
  count: number;
  /**
   * Shifts palette weights toward the scene's dominant colour mood.
   * Defaults to 'gold'.
   */
  colorBias?: ColorBias;
  /**
   * Maximum number of prominent-tier (3–4px) particles.
   * Excess are demoted to main tier. Defaults to 1.
   */
  prominentCap?: number;
  className?: string;
}

export function EmberCanvas({
  count,
  colorBias = "gold",
  prominentCap = 1,
  className,
}: EmberCanvasProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const sectionRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    // ── Desktop-only guard ───────────────────────────────────────────
    if (window.innerWidth < 768) return;

    // ── Reduced-motion guard ─────────────────────────────────────────
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const palette = buildPalette(colorBias);

    let rafId = 0;
    let running = false;
    let width = 0;
    let height = 0;
    let embers: Ember[] = [];
    let frame = 0;

    // ── Resize handling ──────────────────────────────────────────────
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      embers = createEmbers(width, height, count, prominentCap, palette);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    // ── Render loop ──────────────────────────────────────────────────
    const render = () => {
      if (!running) return;

      if (!document.hidden) {
        frame += 0.015;
        ctx.clearRect(0, 0, width, height);

        for (const e of embers) {
          // Advance life
          e.life += 1 / e.maxLife;

          // Respawn when cycle ends or particle exits top
          if (e.life >= 1 || e.y < -10) {
            const next = createEmber(width, height, palette, false, e.tier);
            Object.assign(e, next);
            continue;
          }

          // Horizontal wrap
          if (e.x < -10) e.x = width + 10;
          if (e.x > width + 10) e.x = -10;

          // Movement
          e.x += e.vx + Math.sin(frame + e.phase) * 0.12;
          e.y += e.vy;

          // Alpha
          const envelope = lifeCurve(e.life);
          const pulse = 0.88 + 0.12 * Math.sin(frame * 1.4 + e.pulsePhase);
          const alpha = e.baseAlpha * envelope * pulse;

          if (alpha < 0.01) continue;

          // ── Glow pass (prominent only) ───────────────────────────
          if (e.tier === "prominent") {
            const glowRadius = e.radius * 3;
            const grd = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, glowRadius);
            grd.addColorStop(0, `rgba(${e.colorRgb},${(alpha * 0.28).toFixed(3)})`);
            grd.addColorStop(1, `rgba(${e.colorRgb},0)`);
            ctx.beginPath();
            ctx.arc(e.x, e.y, glowRadius, 0, Math.PI * 2);
            ctx.fillStyle = grd;
            ctx.fill();
          }

          // ── Solid ember body ─────────────────────────────────────
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${e.colorRgb},${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    // ── IntersectionObserver: pause RAF when off-screen ──────────────
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!running) {
              running = true;
              rafId = window.requestAnimationFrame(render);
            }
          } else {
            running = false;
            if (rafId) {
              window.cancelAnimationFrame(rafId);
              rafId = 0;
            }
          }
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(section);

    return () => {
      running = false;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      observer.disconnect();
    };
  }, [count, colorBias, prominentCap]);

  return (
    <div ref={sectionRef} aria-hidden="true" className={cn("pointer-events-none absolute inset-0", className)}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-85 motion-reduce:hidden"
      />
    </div>
  );
}

export default EmberCanvas;
