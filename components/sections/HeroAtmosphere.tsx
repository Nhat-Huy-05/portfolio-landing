"use client";

import * as React from "react";
import Image from "next/image";

type EmberTier = "small" | "main" | "prominent";

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  /** Base alpha for this particle's tier */
  baseAlpha: number;
  /** Current life position 0–1 (0 = just born, 1 = end of life → respawn) */
  life: number;
  /** Total life duration in frames */
  maxLife: number;
  /** Sine phase offset for sway */
  phase: number;
  /** Brightness pulse phase */
  pulsePhase: number;
  /** Particle tier controls size, opacity, and glow */
  tier: EmberTier;
  /** CSS-style rgba string without the alpha component */
  colorRgb: string;
}

/**
 * HeroAtmosphere — Layered dark-fantasy environment for The Kingdom Awaits.
 *
 * Combines:
 * 1. High-detail matte painting (`public/images/hero-kingdom.jpg`) with subtle scroll parallax.
 * 2. Subtle warm golden beacon shimmer aligned with the distant castle break in the clouds.
 * 3. Two independently drifting atmospheric fog layers.
 * 4. Low-density drifting dust/ember motes on a lightweight <canvas>.
 *
 * Respects `prefers-reduced-motion` and cleans up all listeners/frames on unmount.
 */
export default function HeroAtmosphere() {
  const bgRef = React.useRef<HTMLDivElement>(null);
  const fogRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  // Subtle scroll parallax for background & fog
  React.useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;
    let ticking = false;

    const updateParallax = () => {
      ticking = false;
      const y = window.scrollY;
      // Stop updating once scrolled well past the hero
      if (y > window.innerHeight * 1.4) return;

      const isDesktop = window.innerWidth >= 768;
      if (!isDesktop) {
        if (bgRef.current) bgRef.current.style.transform = "";
        if (fogRef.current) fogRef.current.style.transform = "";
        return;
      }

      if (bgRef.current) {
        bgRef.current.style.transform = `translate3d(0, ${y * 0.14}px, 0) scale(1.06)`;
      }
      if (fogRef.current) {
        fogRef.current.style.transform = `translate3d(0, ${y * 0.07}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Low-density drifting dust & warm ember motes
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let embers: Ember[] = [];

    // ── Palette ─────────────────────────────────────────────────────────
    // Weighted color stops: Antique Gold 40%, Amber 30%, Muted Orange 20%, Parchment Ash 10%
    const PALETTE: Array<{ rgb: string; weight: number }> = [
      { rgb: "198,162,98",  weight: 0.40 }, // Antique Gold
      { rgb: "200,130,55",  weight: 0.30 }, // Amber
      { rgb: "185,105,45",  weight: 0.20 }, // Muted Orange
      { rgb: "185,172,148", weight: 0.10 }, // Parchment Ash
    ];

    function pickColor(): string {
      const r = Math.random();
      let acc = 0;
      for (const stop of PALETTE) {
        acc += stop.weight;
        if (r < acc) return stop.rgb;
      }
      return PALETTE[0].rgb;
    }

    // ── Tier assignment ───────────────────────────────────────────────
    // 50% small (1–2px), 38% main (2–3px), 12% prominent (3–4px)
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

    // ── Life-curve envelope ───────────────────────────────────────────
    // Fade-in over first 12%, full 12–80%, fade-out over last 20%
    function lifeCurve(life: number): number {
      if (life < 0.12) return life / 0.12;
      if (life < 0.80) return 1.0;
      return 1.0 - (life - 0.80) / 0.20;
    }

    // ── Ember creation ───────────────────────────────────────────────
    function createEmber(w: number, h: number, randomLife = true): Ember {
      const tier = pickTier();
      const { radius, baseAlpha } = tierProps(tier);
      const maxLife = 180 + Math.random() * 240; // 3–7 seconds at 60fps
      const speedMult = tier === "prominent" ? 0.75 : 1.0;
      return {
        // On respawn, start at a random visible y so particles continuously
        // populate the full canvas rather than spending ~60+ seconds below the
        // viewport before becoming visible (the original bottom-spawn bug).
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.4) * 0.22,
        vy: -(0.18 + Math.random() * 0.28) * speedMult,
        radius,
        baseAlpha,
        // randomLife=true  → random starting phase (initial population)
        // randomLife=false → life=0, triggers fade-in at current position
        life: randomLife ? Math.random() : 0,
        maxLife,
        phase: Math.random() * Math.PI * 2,
        pulsePhase: Math.random() * Math.PI * 2,
        tier,
        colorRgb: pickColor(),
      };
    }

    const createEmbers = (w: number, h: number): Ember[] => {
      const count = w < 768 ? 10 : 28;
      return Array.from({ length: count }, () => createEmber(w, h, true));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      embers = createEmbers(width, height);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    let frame = 0;
    const render = () => {
      if (!document.hidden) {
        frame += 0.015;
        ctx.clearRect(0, 0, width, height);

        for (const e of embers) {
          // Advance life
          e.life += 1 / e.maxLife;

          // Respawn when life cycle completes
          if (e.life >= 1 || e.y < -10) {
            const next = createEmber(width, height, false);
            Object.assign(e, next);
            continue;
          }

          // Horizontal wrap
          if (e.x < -10) e.x = width + 10;
          if (e.x > width + 10) e.x = -10;

          // Movement
          e.x += e.vx + Math.sin(frame + e.phase) * 0.12;
          e.y += e.vy;

          // Alpha = base × life envelope × brightness pulse
          const envelope = lifeCurve(e.life);
          const pulse = 0.88 + 0.12 * Math.sin(frame * 1.4 + e.pulsePhase);
          const alpha = e.baseAlpha * envelope * pulse;

          if (alpha < 0.01) continue;

          // ── Glow pass for prominent particles ──────────────────────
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

          // ── Solid ember body ────────────────────────────────────────
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${e.colorRgb},${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Layer 1: Detailed medieval kingdom matte painting */}
      <div
        ref={bgRef}
        className="absolute inset-0 will-change-transform motion-reduce:transform-none"
        style={{ transform: "scale(1.06)" }}
      >
        <Image
          src="/images/hero-kingdom.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={85}
          className="object-cover object-[80%_center] sm:object-[72%_center] lg:object-center"
        />
      </div>

      {/* Layer 2: Distant warm golden beacon shimmer */}
      <div
        className="animate-candle-breathe absolute right-[14%] top-[14%] h-72 w-72 rounded-full blur-3xl sm:h-96 sm:w-96"
        style={{
          background:
            "radial-gradient(circle, rgba(196, 151, 58, 0.24) 0%, rgba(166, 139, 91, 0.08) 45%, transparent 72%)",
        }}
      />

      {/* Layer 3: Independent drifting fog bands */}
      <div ref={fogRef} className="absolute inset-0 will-change-transform">
        <div
          className="animate-fog-slow absolute -inset-x-[12%] bottom-[8%] h-48 blur-2xl sm:h-64"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 62% 60%, rgba(185, 176, 160, 0.16), rgba(100, 115, 106, 0.08) 45%, transparent 75%)",
          }}
        />
        <div
          className="animate-fog-reverse absolute -inset-x-[15%] bottom-[-4%] h-56 blur-3xl sm:h-72"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 38% 65%, rgba(166, 139, 91, 0.1), rgba(21, 23, 25, 0.35) 55%, transparent 80%)",
          }}
        />
      </div>

      {/* Layer 4: Drifting dust & warm ember motes */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full opacity-90 motion-reduce:hidden"
      />

      {/* Layer 5: Subtle film grain */}
      <div className="kingdom-grain absolute inset-0" />
    </div>
  );
}
