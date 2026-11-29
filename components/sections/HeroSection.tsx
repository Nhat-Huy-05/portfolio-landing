import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import HeroAtmosphere from "@/components/sections/HeroAtmosphere";
import { CandleIcon, CompassIcon } from "@/components/icons/MedievalIcons";

export default function HeroSection() {
  const { personal } = portfolioConfig;

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-svh flex-col overflow-hidden"
    >
      {/* ── Atmospheric background (castle, fog, beacon, embers) ── */}
      <HeroAtmosphere />

      {/* ── Gradient veils — preserve castle visibility while keeping text crisp ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/70 via-background/15 to-background"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/95 via-background/60 to-transparent sm:via-background/45"
      />

      {/* ── Content ──────────────────────────────────────────────── */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-32 sm:px-6 sm:py-40">
        <div className="max-w-xl">
          {/* Status with subtle candlelit hope motif */}
          <p className="animate-rise-in mb-6 flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-primary">
            <CandleIcon className="size-4 text-primary" />
            <span>{personal.status}</span>
          </p>

          {/* Name */}
          <h1 className="animate-rise-in animation-delay-150 font-heading text-6xl font-semibold leading-[1.0] tracking-wide text-foreground sm:text-7xl lg:text-8xl">
            Nguyễn{" "}
            <span className="text-primary">Huy</span>
            <span className="text-primary">.</span>
          </h1>

          {/* Role line */}
          <p className="animate-rise-in animation-delay-300 mt-4 font-mono text-sm uppercase tracking-widest text-foreground/75">
            {personal.title}
            <span className="mx-3 text-primary/60">·</span>
            {personal.location}
          </p>

          {/* Tagline */}
          <p className="animate-rise-in animation-delay-500 mt-8 max-w-lg text-base leading-8 text-foreground/85 sm:text-lg">
            {personal.tagline}
          </p>

          {/* CTAs */}
          <div className="animate-rise-in animation-delay-700 mt-10 flex flex-wrap items-center gap-5">
            <a
              href={`mailto:${personal.email}`}
              className={cn(
                buttonVariants({ size: "lg" }),
                "group gap-2 rounded-none border border-primary/40 px-6 font-mono text-xs uppercase tracking-widest transition-all duration-300 hover:shadow-[0_0_24px_-6px_rgba(166,139,91,0.45)]"
              )}
            >
              Start a Conversation
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <Link
              href="#about"
              className="group inline-flex h-11 items-center gap-2 font-mono text-xs uppercase tracking-widest text-foreground/70 transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span>Enter the Kingdom</span>
              <ArrowDown className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* ── Bottom chapter indicator ─────────────────────────────── */}
      <div
        aria-hidden="true"
        className="animate-fade-in animation-delay-1100 relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-4 pb-8 sm:px-6"
      >
        <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/45">
          <CompassIcon className="size-3.5 text-primary/60" />
          I · The Kingdom Awaits
        </span>
        <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/35 sm:block">
          Scroll to explore
        </span>
      </div>
    </section>
  );
}
