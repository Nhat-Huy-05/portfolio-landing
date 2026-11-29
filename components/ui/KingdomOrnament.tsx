import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * KingdomDivider — Chapter transition banner with symmetrical double-hairline
 * antique-gold filigree, central heraldic diamond seal, and optional chapter label.
 */
export function KingdomDivider({
  chapter,
  className,
}: {
  chapter?: string;
  className?: string;
}) {
  return (
    <div
      role="separator"
      aria-hidden="true"
      className={cn(
        "mx-auto flex w-full max-w-6xl items-center gap-5 px-4 py-6 sm:px-6 sm:py-8",
        className
      )}
    >
      <div className="flex flex-1 flex-col gap-1">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/20 to-primary/50" />
        <div className="h-px w-3/4 self-end bg-gradient-to-r from-transparent to-primary/20" />
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <svg
          viewBox="0 0 56 20"
          className="h-5 w-14 text-primary/75"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
        >
          <path d="M2 10h12M42 10h12" strokeOpacity="0.45" />
          <path d="M16 10l4-4M16 10l4 4M40 10l-4-4M40 10l-4 4" strokeOpacity="0.7" />
          <polygon points="28,2 36,10 28,18 20,10" />
          <polygon points="28,5.5 32.5,10 28,14.5 23.5,10" strokeOpacity="0.5" />
          <circle cx="28" cy="10" r="1.4" fill="currentColor" stroke="none" />
        </svg>
        {chapter && (
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.24em] text-primary/60 sm:inline">
            {chapter}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1">
        <div className="h-px w-full bg-gradient-to-l from-transparent via-primary/20 to-primary/50" />
        <div className="h-px w-3/4 self-start bg-gradient-to-l from-transparent to-primary/20" />
      </div>
    </div>
  );
}

/**
 * EngravedFrame — Sculpted antique-gold corner-bracketed frame for
 * project screenshots, environmental vignettes, and the portrait placeholder.
 */
export function EngravedFrame({
  children,
  className,
  interactive = false,
}: {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
}) {
  return (
    <div
      className={cn(
        "group relative border border-primary/30 bg-card/80 p-1.5 shadow-[inset_0_0_0_1px_rgba(166,139,91,0.08),0_16px_36px_-18px_rgba(0,0,0,0.7)] transition-colors duration-300",
        interactive && "hover:border-primary/55",
        className
      )}
    >
      {/* Corner brackets */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-px -left-px z-10 size-3.5 border-t-2 border-l-2 border-primary/70 transition-all duration-300",
          interactive && "group-hover:size-4.5 group-hover:border-primary"
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-px -right-px z-10 size-3.5 border-t-2 border-r-2 border-primary/70 transition-all duration-300",
          interactive && "group-hover:size-4.5 group-hover:border-primary"
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -bottom-px -left-px z-10 size-3.5 border-b-2 border-l-2 border-primary/70 transition-all duration-300",
          interactive && "group-hover:size-4.5 group-hover:border-primary"
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -bottom-px -right-px z-10 size-3.5 border-b-2 border-r-2 border-primary/70 transition-all duration-300",
          interactive && "group-hover:size-4.5 group-hover:border-primary"
        )}
      />
      {children}
    </div>
  );
}
