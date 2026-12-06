import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import type { Project } from "@/config/portfolio";
import { KeyIcon, CrestIcon } from "@/components/icons/MedievalIcons";
import { EngravedFrame } from "@/components/ui/KingdomOrnament";
import Reveal from "@/components/motion/Reveal";
import EmberCanvas from "@/components/motion/EmberCanvas";

/** Clearly-labelled image placeholder — replace with real screenshot when available */
function ProjectImagePlaceholder({ projectName }: { projectName: string }) {
  return (
    <EngravedFrame interactive>
      <div
        className="relative flex aspect-video w-full items-center justify-center overflow-hidden bg-gradient-to-b from-secondary/45 via-background to-background"
        aria-label={`Screenshot placeholder for ${projectName}`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#A68B5B 1px, transparent 1px), linear-gradient(to right, #A68B5B 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative flex flex-col items-center gap-2 text-center">
          <CrestIcon className="size-8 text-primary/30 transition-colors duration-300 group-hover:text-primary/55" />
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/70">
            {projectName} — Screenshot Placeholder
          </p>
          <p className="font-mono text-[9px] text-muted-foreground/45">
            Replace with real application screenshot
          </p>
        </div>
      </div>
    </EngravedFrame>
  );
}

function ProjectMedia({ project }: { project: Project }) {
  if (!project.imageSrc) {
    return <ProjectImagePlaceholder projectName={project.name} />;
  }

  return (
    <EngravedFrame interactive className="p-0">
      <div className="group/image relative aspect-video w-full overflow-hidden bg-[#0f1113]">
        {/* Dark atmospheric overlay — clears on hover */}
        <div
          className="absolute inset-0 z-10 bg-black/35 transition-opacity duration-500 group-hover/image:opacity-0"
          aria-hidden="true"
        />
        <Image
          src={project.imageSrc}
          alt={project.imageAlt ?? `${project.name} application screenshot`}
          fill
          sizes="(max-width: 768px) 100vw, 45vw"
          quality={90}
          className="h-full w-full object-cover object-top transition-all duration-500 ease-out group-hover:scale-[1.015] group-hover:brightness-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-hover:brightness-100"
        />
      </div>
    </EngravedFrame>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ordinal = String(index + 1).padStart(2, "0");

  return (
    <Reveal delayMs={index * 100}>
      <article className="grid gap-8 border border-primary/20 bg-background/82 p-6 backdrop-blur-[2px] transition-colors duration-300 hover:border-primary/40 hover:shadow-[inset_0_0_20px_rgba(166,139,91,0.05)] sm:p-8 md:grid-cols-[0.9fr_1.1fr] md:gap-12 lg:gap-16">
        {/* ── Left: project screenshot ──────────────────────────── */}
        <div className="flex flex-col gap-4">
          <ProjectMedia project={project} />

          {/* Quick meta under image */}
          <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground md:text-[11px]">
            <span>
              {project.type === "team" ? "Team Project" : "Personal Project"}
            </span>
            <span aria-hidden="true" className="text-primary/40">
              ·
            </span>
            <span>{project.role}</span>
          </div>

          {/* Technology list */}
          <ul
            className="flex flex-wrap gap-1.5"
            aria-label={`Technologies used in ${project.name}`}
          >
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="border border-border bg-card/65 px-2.5 py-1 font-mono text-[10px] text-foreground/85 transition-colors hover:border-primary/40"
              >
                {tech}
              </li>
            ))}
          </ul>
          {project.techUnverified && (
            <p className="font-mono text-[9px] uppercase tracking-wide text-muted-foreground/65">
              * Technology list provided by developer, not independently
              verified against repository.
            </p>
          )}
        </div>

        {/* ── Right: project details ────────────────────────────── */}
        <div className="flex flex-col">
          {/* Number + name */}
          <p
            aria-hidden="true"
            className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary"
          >
            <KeyIcon className="size-4 text-primary/85" />
            <span>Quest {ordinal}</span>
          </p>
          <h3 className="font-heading text-2xl font-semibold tracking-wide text-foreground sm:text-3xl md:text-3xl">
            {project.name}
          </h3>
          <p className="mt-1 font-mono text-sm uppercase tracking-widest text-muted-foreground">
            — {project.tagline}
          </p>

          {/* Description */}
          <p className="mt-6 text-sm leading-6 text-foreground/80 sm:text-base md:leading-7">
            {project.description}
          </p>

          {/* Responsibilities */}
          {project.responsibilities && project.responsibilities.length > 0 && (
            <div className="mt-6">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-primary/80 md:text-[11px]">
                My contributions
              </p>
              <ul className="flex flex-col gap-2">
                {project.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-foreground/80"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[9px] block h-px w-4 shrink-0 bg-primary/60"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* CTA */}
          {project.liveUrl && (
            <div className="mt-8">
              <Link
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.name} live site (opens in new tab)`}
                className="group inline-flex items-center gap-2 border border-primary/40 px-4 py-2.5 font-mono text-xs uppercase tracking-widest text-primary transition-[color,background-color,border-color,transform] duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Visit Live Site
                <ArrowUpRight
                  className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          )}
        </div>
      </article>
    </Reveal>
  );
}

export default function ProjectsSection() {
  const { projects } = portfolioConfig;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-20 overflow-hidden py-24 sm:py-32"
    >
      {/* ── Full-section Ancient Archive environmental background ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
      >
        <Image
          src="/images/projects-archive.jpg"
          alt=""
          fill
          loading="lazy"
          sizes="100vw"
          quality={85}
          className="object-cover object-[75%_38%] sm:object-[70%_35%] lg:object-center opacity-35 sm:opacity-40 lg:opacity-45"
        />
        {/* Feathered top/bottom transitions into #151719 */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/30 to-background" />
        {/* Mobile: uniform left veil; desktop: directional fade leaving right side open */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-background/20 sm:from-background/85 sm:via-background/45 sm:to-transparent lg:from-background/80 lg:via-background/35 lg:to-transparent" />
        {/* Ambient drifting embers (desktop-only) */}
        <EmberCanvas count={8} colorBias="archive" prominentCap={1} />
      </div>

      {/* ── Foreground content ───────────────────────────────────── */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mb-12 max-w-xl">
            <p className="mb-4 flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-primary">
              <KeyIcon className="size-5 text-primary" />
              <span>IV · Quests &amp; Accomplishments</span>
            </p>
            <h2
              id="projects-heading"
              className="font-heading text-4xl font-semibold leading-tight tracking-wide text-foreground sm:text-5xl md:leading-[1.1]"
            >
              Completed <span className="text-primary">Quests.</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-foreground/85 sm:text-base">
              Real projects built with real technologies. Descriptions and
              technology lists reflect my direct contributions and knowledge.
            </p>
          </div>
        </Reveal>

        {/* Project list — real screenshots remain crisp and unobstructed */}
        <div className="flex flex-col gap-10">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
