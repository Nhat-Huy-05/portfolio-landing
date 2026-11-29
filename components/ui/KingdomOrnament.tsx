import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * KingdomDivider — Symmetrical engraved hairline divider with a central diamond motif.
 * Used sparingly between narrative chapters.
 */
export function KingdomDivider({ className }: { className?: string }) {
  return (
    <div
      role="separator"
      aria-hidden="true"
      className={cn("mx-auto flex w-full max-w-6xl items-center gap-4 px-4 sm:px-6", className)}
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/25 to-primary/40" />
      <svg
        viewBox="0 0 24 12"
        className="h-3 w-6 shrink-0 text-primary/60"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <polygon points="12,1 17,6 12,11 7,6" />
        <circle cx="12" cy="6" r="1.1" fill="currentColor" stroke="none" />
        <path d="M1 6h4M19 6h4" strokeOpacity="0.5" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-primary/25 to-primary/40" />
    </div>
  );
}

/**
 * EngravedFrame — Restrained antique-gold corner-bracketed frame for
 * project screenshots and the portrait placeholder.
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
        "group relative border border-primary/20 bg-card/60 p-1.5 transition-colors duration-300",
        interactive && "hover:border-primary/45",
        className
      )}
    >
      {/* Corner brackets */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-px -left-px size-3 border-t border-l border-primary/60 transition-all duration-300",
          interactive && "group-hover:size-4 group-hover:border-primary"
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-px -right-px size-3 border-t border-r border-primary/60 transition-all duration-300",
          interactive && "group-hover:size-4 group-hover:border-primary"
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -bottom-px -left-px size-3 border-b border-l border-primary/60 transition-all duration-300",
          interactive && "group-hover:size-4 group-hover:border-primary"
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -bottom-px -right-px size-3 border-b border-r border-primary/60 transition-all duration-300",
          interactive && "group-hover:size-4 group-hover:border-primary"
        )}
      />
      {children}
    </div>
  );
}
