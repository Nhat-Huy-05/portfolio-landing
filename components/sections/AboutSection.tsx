import Image from "next/image";
import { portfolioConfig } from "@/config/portfolio";
import { CrestIcon, QuillIcon } from "@/components/icons/MedievalIcons";
import { EngravedFrame } from "@/components/ui/KingdomOrnament";
import Reveal from "@/components/motion/Reveal";

/**
 * PortraitPlaceholder — Deliberately designed medieval frame ready to be
 * swapped with a real photograph later via `next/image`.
 */
function PortraitPlaceholder({ name, nickname }: { name: string; nickname: string }) {
  return (
    <EngravedFrame className="max-w-[16rem]" interactive>
      <div
        className="relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-secondary/50 via-background to-background p-6 text-center"
        aria-label={`Portrait placeholder for ${name}`}
      >
        {/* Subtle stone & candle vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 35%, rgba(166, 139, 91, 0.1) 0%, transparent 65%)",
          }}
        />
        <CrestIcon className="relative mb-3 size-12 text-primary/45 transition-colors duration-300 group-hover:text-primary/70" />
        <p className="relative font-heading text-2xl font-semibold tracking-widest text-foreground/75">
          {nickname}
        </p>
        <p className="relative mt-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          Portrait Placeholder
        </p>
        <p className="relative mt-1 font-mono text-[9px] text-muted-foreground/60">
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
      {/* ── Supporting candlelit study backdrop (restrained opacity) ── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
        <Image
          src="/images/about-study.jpg"
          alt=""
          fill
          loading="lazy"
          sizes="100vw"
          quality={80}
          className="object-cover object-center opacity-[0.14]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/75 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/90" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-16 lg:grid-cols-[0.88fr_1.12fr] lg:gap-20">
          {/* ── Left column: section identity & portrait placeholder ── */}
          <Reveal>
            <div>
              <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
                <QuillIcon className="size-4 text-primary" />
                <span>II · The Adventurer&apos;s Chronicle</span>
              </p>
              <h2
                id="about-heading"
                className="max-w-xs font-heading text-4xl font-semibold leading-tight tracking-wide text-foreground sm:text-5xl"
              >
                The One Who{" "}
                <span className="text-primary">Builds.</span>
              </h2>

              <div className="mt-8">
                <PortraitPlaceholder
                  name={personal.name}
                  nickname={personal.nickname}
                />
              </div>

              {/* Identity tokens */}
              <div className="mt-8 flex flex-col gap-3 border-l border-primary/25 pl-4">
                {[
                  { label: "Name", value: `${personal.name} · ${personal.nickname}` },
                  { label: "Role", value: personal.title },
                  { label: "Status", value: personal.status },
                  { label: "Direction", value: "Aspiring Full-stack Developer" },
                  { label: "Location", value: personal.location },
                ].map(({ label, value }) => (
                  <div key={label} className="grid grid-cols-[5.5rem_1fr] gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      {label}
                    </span>
                    <span className="font-mono text-[11px] text-foreground/80">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* ── Right column: narrative text + principles ────────── */}
          <Reveal delayMs={120}>
            <div>
              {/* Bio paragraphs */}
              <div className="flex flex-col gap-5">
                {personal.about.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-8 text-foreground/80 sm:text-[1.0625rem]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Principles list */}
              <div className="mt-12 border-t border-border">
                {personal.about.corePrinciples.map((principle, index) => (
                  <article
                    key={principle.title}
                    className="grid gap-3 border-b border-border py-6 sm:grid-cols-[3rem_1fr] sm:gap-6"
                  >
                    <span
                      aria-hidden="true"
                      className="font-mono text-[10px] uppercase tracking-widest text-primary"
                    >
                      0{index + 1}
                    </span>
                    <div className="grid gap-2 sm:grid-cols-[1fr_1.4fr] sm:gap-8">
                      <h3 className="font-heading text-sm font-semibold tracking-wide text-foreground">
                        {principle.title}
                      </h3>
                      <p className="text-sm leading-6 text-muted-foreground">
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
