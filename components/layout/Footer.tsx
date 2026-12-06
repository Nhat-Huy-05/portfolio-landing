"use client";

import { ArrowUp } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

export default function Footer() {
  const { personal } = portfolioConfig;
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-6 sm:px-6 sm:py-8">
        {/* Brand — Compact left-aligned info */}
        <div className="flex flex-col gap-1">
          <p
            className="text-sm font-semibold uppercase tracking-wider text-foreground sm:text-base"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            {personal.name}
          </p>
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            {personal.title} <span className="mx-2 text-primary/40">·</span> ©{" "}
            {year}
          </p>
        </div>

        {/* Back to Top — Right-aligned */}
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <span className="hidden sm:inline">Back to Top</span>
          <span className="sm:hidden">Top</span>
          <ArrowUp
            className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </footer>
  );
}
