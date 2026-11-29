"use client";

import * as React from "react";
import Image from "next/image";

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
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

    const createEmbers = (w: number, h: number): Ember[] => {
      const count = w < 768 ? 10 : 22;
      return Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.35) * 0.18,
        vy: -(0.12 + Math.random() * 0.24),
        radius: 0.8 + Math.random() * 1.4,
        alpha: 0.18 + Math.random() * 0.36,
        phase: Math.random() * Math.PI * 2,
      }));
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
          e.x += e.vx + Math.sin(frame + e.phase) * 0.1;
          e.y += e.vy;

          if (e.y < -10) {
            e.y = height + 10;
            e.x = Math.random() * width;
          }
          if (e.x < -10) e.x = width + 10;
          if (e.x > width + 10) e.x = -10;

          const pulse = 0.7 + 0.3 * Math.sin(frame * 1.6 + e.phase);
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(198, 162, 98, ${(e.alpha * pulse).toFixed(3)})`;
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
