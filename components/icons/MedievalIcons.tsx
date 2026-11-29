import * as React from "react";
import { cn } from "@/lib/utils";

export interface MedievalIconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

const baseProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
  focusable: "false" as const,
};

/** Heraldic crest — used for brand mark and chapter emblems */
export function CrestIcon({ className, ...props }: MedievalIconProps) {
  return (
    <svg {...baseProps} className={cn("size-5", className)} {...props}>
      <path d="M12 2.5L4.5 5.5v6.2c0 4.9 3.2 8.7 7.5 9.8 4.3-1.1 7.5-4.9 7.5-9.8V5.5L12 2.5z" />
      <path d="M12 6.2v11.6" strokeOpacity="0.45" />
      <path d="M8.5 10.5L12 7.5l3.5 3-3.5 3.5-3.5-3.5z" strokeOpacity="0.85" />
    </svg>
  );
}

/** Ancient crown — symbol of the Forgotten Kingdom */
export function CrownIcon({ className, ...props }: MedievalIconProps) {
  return (
    <svg {...baseProps} className={cn("size-5", className)} {...props}>
      <path d="M3.5 17.5h17" />
      <path d="M4.5 15L3 7.5l5 3.8L12 5l4 6.3 5-3.8L19.5 15H4.5z" />
      <circle cx="12" cy="11.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Compass / astrolabe — navigation & journey motif */
export function CompassIcon({ className, ...props }: MedievalIconProps) {
  return (
    <svg {...baseProps} className={cn("size-5", className)} {...props}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="6" strokeOpacity="0.35" />
      <polygon points="12,5.8 14,12 12,18.2 10,12" strokeOpacity="0.9" />
      <path d="M6.5 12h2M15.5 12h2" strokeOpacity="0.5" />
    </svg>
  );
}

/** Candle & flame — hope and light within darkness */
export function CandleIcon({ className, ...props }: MedievalIconProps) {
  return (
    <svg {...baseProps} className={cn("size-5", className)} {...props}>
      <path d="M12 3.2c1.4 1.8 2.2 3.1 2.2 4.3a2.2 2.2 0 1 1-4.4 0c0-1.2.8-2.5 2.2-4.3z" />
      <path d="M12 10v1.5" strokeOpacity="0.7" />
      <rect x="9.2" y="11.5" width="5.6" height="8.5" rx="0.6" />
      <path d="M7 20h10" />
      <path d="M9.5 14.2c1 .5 1.8.2 2.6-.3" strokeOpacity="0.45" />
    </svg>
  );
}

/** Quill & manuscript line — The Adventurer's Chronicle */
export function QuillIcon({ className, ...props }: MedievalIconProps) {
  return (
    <svg {...baseProps} className={cn("size-5", className)} {...props}>
      <path d="M19.5 4.5c-4.8.4-9.2 3.2-11.8 7.7L6 15.5l3.3-1.7c4.5-2.6 7.3-7 7.7-11.8" />
      <path d="M6 15.5L4 20" />
      <path d="M10.5 11.5l3.5-3.5" strokeOpacity="0.5" />
      <path d="M8.5 20h11" strokeOpacity="0.45" />
    </svg>
  );
}

/** Open Tome / Chronicle book — personal story and knowledge */
export function OpenBookIcon({ className, ...props }: MedievalIconProps) {
  return (
    <svg {...baseProps} className={cn("size-5", className)} {...props}>
      <path d="M12 6.5c-2.2-1.4-5-1.8-8-1.3v12.3c3-.5 5.8-.1 8 1.3 2.2-1.4 5-1.8 8-1.3V5.2c-3-.5-5.8-.1-8 1.3z" />
      <path d="M12 6.5v12.3" strokeOpacity="0.6" />
      <path d="M6.5 9.2h3M6.5 12.2h2.5M14.5 9.2h3M15 12.2h2.5" strokeOpacity="0.4" />
    </svg>
  );
}

/** Broadsword — discipline & craft */
export function SwordIcon({ className, ...props }: MedievalIconProps) {
  return (
    <svg {...baseProps} className={cn("size-5", className)} {...props}>
      <path d="M19.5 4.5l-9.8 9.8" />
      <path d="M19.5 4.5l-3.8.5-7.7 7.7" strokeOpacity="0.6" />
      <path d="M19.5 4.5l-.5 3.8-7.7 7.7" strokeOpacity="0.6" />
      <path d="M6.8 11.4l5.8 5.8" />
      <path d="M8.5 15.5L5 19" />
      <circle cx="4.5" cy="19.5" r="0.9" />
    </svg>
  );
}

/** Heater shield — stability & structure */
export function ShieldIcon({ className, ...props }: MedievalIconProps) {
  return (
    <svg {...baseProps} className={cn("size-5", className)} {...props}>
      <path d="M12 3l7 2.8v5.7c0 4.6-2.9 8.1-7 9.5-4.1-1.4-7-4.9-7-9.5V5.8L12 3z" />
      <path d="M12 6.8v10.4M8.2 10.5h7.6" strokeOpacity="0.45" />
    </svg>
  );
}

/** Ancient skeleton key — Quests & Accomplishments */
export function KeyIcon({ className, ...props }: MedievalIconProps) {
  return (
    <svg {...baseProps} className={cn("size-5", className)} {...props}>
      <circle cx="8" cy="12" r="3.8" />
      <circle cx="8" cy="12" r="1.4" strokeOpacity="0.45" />
      <path d="M11.8 12h8.7" />
      <path d="M17.5 12v3.2" />
      <path d="M20.2 12v2.4" />
    </svg>
  );
}

/** Perched raven — Send a Raven */
export function RavenIcon({ className, ...props }: MedievalIconProps) {
  return (
    <svg {...baseProps} className={cn("size-5", className)} {...props}>
      <path d="M15.5 5.2c1.2-.2 2.4.2 3.2 1l2.1.6-1.8 1.2c-.4 2.8-2 5.4-4.6 7.3L9.5 19l-5 1 2.2-3.2c1-2.8 2.8-5.4 5-7.4.6-2.2 2-3.9 3.8-4.2z" />
      <path d="M11.2 13.5l-4.7 3.8" strokeOpacity="0.5" />
      <circle cx="16.4" cy="7.1" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Skill category engraved motifs — subtle, non-RPG geometric/medieval marks */
export function SkillCategoryIcon({
  category,
  className,
}: {
  category: string;
  className?: string;
}) {
  const key = category.toLowerCase();
  if (key.includes("core")) return <CompassIcon className={className} />;
  if (key.includes("frontend")) return <SwordIcon className={className} />;
  if (key.includes("styl")) return <CandleIcon className={className} />;
  if (key.includes("data")) return <ShieldIcon className={className} />;
  if (key.includes("tool")) return <KeyIcon className={className} />;
  if (key.includes("design")) return <QuillIcon className={className} />;
  return <CrestIcon className={className} />;
}
