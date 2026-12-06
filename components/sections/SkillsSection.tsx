import Image from "next/image";
import { portfolioConfig } from "@/config/portfolio";
import { SkillCategoryIcon, SwordIcon } from "@/components/icons/MedievalIcons";
import Reveal from "@/components/motion/Reveal";
import EmberCanvas from "@/components/motion/EmberCanvas";

export default function SkillsSection() {
  const { skillCategories } = portfolioConfig;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-20 overflow-hidden py-24 sm:py-32"
    >
      {/* ── Full-section Ancient Armory environmental background ─── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
      >
        <Image
          src="/images/skills-armory.jpg"
          alt=""
          fill
          loading="lazy"
          sizes="100vw"
          quality={85}
          className="object-cover object-[50%_22%] sm:object-[50%_28%] lg:object-center opacity-35 sm:opacity-42 lg:opacity-50"
        />
        {/* Feathered top/bottom transitions into #151719 */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/50 to-background sm:via-background/35" />
        {/* Soft vignette framing the vaulted chamber */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-background/70" />
        {/* Ambient drifting embers (desktop-only) */}
        <EmberCanvas count={10} colorBias="amber" prominentCap={2} />
      </div>

      {/* ── Foreground content ───────────────────────────────────── */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Centered chamber header */}
        <Reveal>
          <div className="mx-auto mb-14 max-w-xl text-center">
            <p className="mb-4 inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-primary">
              <SwordIcon className="size-5 text-primary" />
              <span>III · Abilities &amp; Masteries</span>
            </p>
            <h2
              id="skills-heading"
              className="font-heading text-4xl font-semibold leading-tight tracking-wide text-foreground sm:text-5xl md:leading-[1.1]"
            >
              The <span className="text-primary">Arsenal.</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-foreground/80 sm:text-base">
              Technologies and tools I work with to bring web products from
              concept to deployment.
            </p>
          </div>
        </Reveal>

        {/* 3-column desktop / 2-column tablet / 1-column mobile grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <Reveal
              key={category.category}
              delayMs={index * 70}
              className="h-full"
            >
              <article className="group flex h-full flex-col justify-between gap-5 border border-primary/25 bg-background/82 p-6 backdrop-blur-[2px] transition-colors duration-300 hover:border-primary/50">
                <div>
                  {/* Sculpted antique-metal medallion + category title */}
                  <div className="mb-5 flex items-center gap-3.5">
                    <span
                      aria-hidden="true"
                      className="flex size-12 shrink-0 items-center justify-center border border-primary/35 bg-card/90 text-primary shadow-[inset_0_0_12px_rgba(166,139,91,0.12)] transition-all duration-300 group-hover:border-primary/70 group-hover:shadow-[inset_0_0_16px_rgba(166,139,91,0.22)]"
                    >
                      <SkillCategoryIcon
                        category={category.category}
                        className="size-6"
                      />
                    </span>
                    <div>
                      <p
                        aria-hidden="true"
                        className="font-mono text-[10px] uppercase tracking-widest text-primary/85 md:text-[11px]"
                      >
                        0{index + 1}
                      </p>
                      <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-foreground md:text-base">
                        {category.category}
                      </h3>
                    </div>
                  </div>

                  {/* Skills */}
                  <ul
                    className="flex flex-wrap gap-2"
                    aria-label={`${category.category} skills`}
                  >
                    {category.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className={
                          skill.highlight
                            ? "border border-primary/40 bg-card/85 px-3 py-1.5 font-mono text-xs text-foreground transition-colors duration-200 hover:border-primary/75 hover:text-primary"
                            : "border border-border bg-card/65 px-3 py-1.5 font-mono text-xs text-foreground/75 transition-colors duration-200 hover:border-primary/40 hover:text-foreground"
                        }
                      >
                        {skill.name}
                      </li>
                    ))}
                  </ul>
                </div>

                {category.description && (
                  <p className="border-t border-border/70 pt-3 text-xs leading-5 text-foreground/70">
                    {category.description}
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
