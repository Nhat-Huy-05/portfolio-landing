import Image from "next/image";
import { portfolioConfig } from "@/config/portfolio";
import {
  CrestIcon,
  OpenBookIcon,
  QuillIcon,
} from "@/components/icons/MedievalIcons";
import { EngravedFrame } from "@/components/ui/KingdomOrnament";
import Reveal from "@/components/motion/Reveal";
import EmberCanvas from "@/components/motion/EmberCanvas";

/**
 * PortraitPlaceholder — Deliberately designed medieval stone-and-gold frame
 * ready to be swapped with a real photograph later via `next/image`.
 */
function PortraitPlaceholder({
  name,
  nickname,
}: {
  name: string;
  nickname: string;
}) {
  return (
    <EngravedFrame className="w-full max-w-[15rem]" interactive>
      <div
        className="kingdom-surface relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden p-5 text-center"
        aria-label={`Portrait placeholder for ${name}`}
      >
        {/* Engraved arched inner stone recess */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-t-[5rem] border border-primary/20 transition-colors duration-300 group-hover:border-primary/40"
        />
        {/* Subtle stone & candlelit radial highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 34%, rgba(166, 139, 91, 0.16) 0%, transparent 68%)",
          }}
        />
        <CrestIcon className="relative mb-3 size-14 text-primary/60 transition-colors duration-300 group-hover:text-primary/90" />
        <p className="relative font-heading text-2xl font-semibold tracking-widest text-foreground">
          {nickname}
        </p>
        <span
          aria-hidden="true"
          className="relative my-2.5 block h-px w-10 bg-primary/40"
        />
        <p className="relative font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          Portrait Placeholder
        </p>
        <p className="relative mt-1 font-mono text-[9px] text-muted-foreground/70">
          Replace with real photo
        </p>
      </div>
    </EngravedFrame>
  );
}

export default function AboutSection() {
  const { personal } = portfolioConfig;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-20 overflow-hidden py-24 sm:py-32"
    >
      {/* ── Full-section Candlelit Study environmental background ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
      >
        <Image
          src="/images/about-study.jpg"
          alt=""
          fill
          loading="lazy"
          sizes="100vw"
          quality={85}
          className="object-cover object-[50%_25%] sm:object-[50%_30%] lg:object-center opacity-30 sm:opacity-40 lg:opacity-55"
        />
        {/* Top & bottom feathered transitions into #151719 */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        {/* Mobile: uniform readability veil (image is lighter/shorter). Desktop: directional right scrim */}
        <div className="absolute inset-0 bg-background/60 sm:bg-background/50 lg:bg-transparent lg:bg-gradient-to-l lg:from-background/95 lg:via-background/80 lg:to-background/25" />
        {/* Ambient drifting embers (desktop-only) */}
        <EmberCanvas count={10} colorBias="gold" prominentCap={2} />
      </div>

      {/* ── Foreground content ───────────────────────────────────── */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mb-12">
            <p className="mb-4 flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-primary">
              <QuillIcon className="size-5 text-primary" />
              <span>II · The Adventurer&apos;s Chronicle</span>
            </p>
            <h2
              id="about-heading"
              className="font-heading text-4xl font-semibold leading-tight tracking-wide text-foreground sm:text-5xl md:leading-[1.1]"
            >
              The One Who <span className="text-primary">Builds.</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          {/* ── Left column: Portrait Frame + Identity Ledger ────── */}
          <Reveal>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start lg:flex-col">
              <PortraitPlaceholder
                name={personal.name}
                nickname={personal.nickname}
              />

              {/* Identity ledger */}
              <div className="flex-1 border border-primary/20 bg-background/80 p-5 backdrop-blur-[2px] lg:w-full">
                <div className="flex flex-col gap-3">
                  {[
                    {
                      label: "Name",
                      value: `${personal.name} (${personal.nickname})`,
                    },
                    { label: "Role", value: personal.title },
                    { label: "Status", value: personal.status },
                    {
                      label: "Direction",
                      value: "Aspiring Full-stack Developer",
                    },
                    { label: "Location", value: personal.location },
                  ].map(({ label, value }) => (
                    <div
                      key={label}
                      className="grid grid-cols-[5.5rem_1fr] gap-2 border-b border-border/60 pb-2 last:border-none last:pb-0"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-widest text-primary/85 md:text-[11px]">
                        {label}
                      </span>
                      <span className="font-mono text-xs text-foreground">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* ── Right column: narrative text + principles ────────── */}
          <Reveal delayMs={120}>
            <div className="flex flex-col justify-between">
              {/* Bio paragraphs */}
              <div className="flex flex-col gap-5">
                {personal.about.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-7 text-foreground/90 sm:text-[1.0625rem] md:leading-8"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Principles list */}
              <div className="mt-12 border-t border-primary/25">
                <p className="flex items-center gap-2.5 pt-5 pb-2 font-mono text-xs uppercase tracking-widest text-primary">
                  <OpenBookIcon className="size-4 text-primary" />
                  <span>Guiding Principles</span>
                </p>
                {personal.about.corePrinciples.map((principle, index) => (
                  <article
                    key={principle.title}
                    className="grid gap-3 border-b border-border py-5 sm:grid-cols-[3rem_1fr] sm:gap-6"
                  >
                    <span
                      aria-hidden="true"
                      className="font-mono text-xs uppercase tracking-widest text-primary/85"
                    >
                      0{index + 1}
                    </span>
                    <div className="grid gap-2 sm:grid-cols-[1fr_1.4fr] sm:gap-8">
                      <h3 className="font-heading text-sm font-semibold tracking-wide text-foreground">
                        {principle.title}
                      </h3>
                      <p className="text-sm leading-6 text-foreground/75">
                        {principle.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
