import { portfolioConfig } from "@/config/portfolio";
import { SkillCategoryIcon, SwordIcon } from "@/components/icons/MedievalIcons";
import Reveal from "@/components/motion/Reveal";

export default function SkillsSection() {
  const { skillCategories } = portfolioConfig;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-16 lg:grid-cols-[0.88fr_1.12fr] lg:gap-20">
          {/* ── Left column: section identity ───────────────────── */}
          <Reveal>
            <div>
              <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
                <SwordIcon className="size-4 text-primary" />
                <span>III · Abilities &amp; Masteries</span>
              </p>
              <h2
                id="skills-heading"
                className="max-w-xs font-heading text-4xl font-semibold leading-tight tracking-wide text-foreground sm:text-5xl"
              >
                The{" "}
                <span className="text-primary">Arsenal.</span>
              </h2>
              <p className="mt-6 max-w-xs text-sm leading-7 text-muted-foreground">
                Technologies and tools I work with to bring web products from concept to deployment.
              </p>
            </div>
          </Reveal>

          {/* ── Right column: skill categories ───────────────────── */}
          <Reveal delayMs={100}>
            <div className="border-t border-border">
              {skillCategories.map((category, index) => (
                <article
                  key={category.category}
                  className="group grid gap-4 border-b border-border py-6 transition-colors duration-300 hover:border-primary/30 sm:grid-cols-[9.5rem_1fr] sm:gap-8"
                >
                  {/* Category meta with engraved symbol */}
                  <div className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex size-8 shrink-0 items-center justify-center border border-primary/25 bg-secondary/40 text-primary/75 transition-colors duration-300 group-hover:border-primary/60 group-hover:text-primary"
                    >
                      <SkillCategoryIcon category={category.category} className="size-4" />
                    </span>
                    <div>
                      <p
                        aria-hidden="true"
                        className="font-mono text-[10px] uppercase tracking-widest text-primary/80"
                      >
                        0{index + 1}
                      </p>
                      <h3 className="font-mono text-xs uppercase tracking-wide text-foreground/90">
                        {category.category}
                      </h3>
                    </div>
                  </div>

                  {/* Skills */}
                  <div>
                    <ul
                      className="flex flex-wrap gap-2"
                      aria-label={`${category.category} skills`}
                    >
                      {category.skills.map((skill) => (
                        <li
                          key={skill.name}
                          className={
                            skill.highlight
                              ? "border border-primary/35 bg-card/50 px-3 py-1.5 font-mono text-xs text-foreground/90 transition-colors duration-200 hover:border-primary/70 hover:text-primary"
                              : "border border-border bg-card/30 px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors duration-200 hover:border-primary/35 hover:text-foreground"
                          }
                        >
                          {skill.name}
                        </li>
                      ))}
                    </ul>
                    {category.description && (
                      <p className="mt-3 text-xs leading-5 text-muted-foreground/75">
                        {category.description}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
