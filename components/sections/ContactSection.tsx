import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { RavenIcon } from "@/components/icons/MedievalIcons";
import Reveal from "@/components/motion/Reveal";
import EmberCanvas from "@/components/motion/EmberCanvas";

export default function ContactSection() {
  const { contact } = portfolioConfig;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-20 overflow-hidden py-28 sm:py-36"
    >
      {/* ── Full-section Watchtower & Raven environmental background ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
      >
        <Image
          src="/images/contact-raven.jpg"
          alt=""
          fill
          loading="lazy"
          sizes="100vw"
          quality={85}
          className="object-cover object-[65%_top] sm:object-[70%_top] md:object-[76%_center] lg:object-right opacity-50 sm:opacity-55 md:opacity-70"
        />
        {/* Feathered top/bottom transitions into #151719 */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        {/* Directional left-to-right scrim: crisp contrast on left, open raven & beacon on right */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/50 sm:to-background/40 md:via-background/82 md:to-transparent" />
        {/* Subtle distant beacon glow through fog */}
        <div
          className="animate-candle-breathe absolute right-[12%] top-[28%] h-40 w-40 rounded-full blur-3xl sm:h-48 sm:w-48"
          style={{
            background:
              "radial-gradient(circle, rgba(196, 151, 58, 0.16) 0%, rgba(166, 139, 91, 0.05) 50%, transparent 75%)",
          }}
        />
        {/* Ambient drifting embers (desktop-only) */}
        <EmberCanvas count={8} colorBias="beacon" prominentCap={1} />
      </div>

      {/* ── Foreground content (left-anchored) ───────────────────── */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-xl">
          <Reveal>
            <p className="mb-4 flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-primary">
              <RavenIcon className="size-5 text-primary" />
              <span>V · Send a Raven</span>
            </p>

            <h2
              id="contact-heading"
              className="font-heading text-4xl font-semibold leading-tight tracking-wide text-foreground sm:text-5xl md:leading-[1.1]"
            >
              {contact.title}
            </h2>
            <p className="mt-5 text-base leading-7 text-foreground/85 md:leading-8">
              {contact.subtitle}
            </p>

            {/* Primary Email CTA */}
            <div className="mt-9">
              <a
                href={`mailto:${contact.email}`}
                aria-label={`Send email to ${contact.email}`}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "group h-12 gap-3 rounded-none border border-primary/45 px-6 font-mono text-xs uppercase tracking-widest transition-all duration-300 hover:shadow-[0_0_24px_-6px_rgba(166,139,91,0.45)]",
                )}
              >
                <Mail className="size-4" aria-hidden="true" />
                {contact.email}
                <ArrowUpRight
                  className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <div
              className="kingdom-divider my-9"
              role="separator"
              aria-hidden="true"
            />

            {/* Social links + location */}
            <div className="flex flex-wrap items-center justify-between gap-6">
              <nav
                aria-label="Social links"
                className="flex flex-wrap items-center gap-4"
              >
                {contact.social.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.ariaLabel}
                    className="group inline-flex items-center gap-2 border border-primary/25 bg-background/75 px-4 py-2 font-mono text-xs uppercase tracking-widest text-foreground/90 backdrop-blur-[2px] transition-[color,border-color,transform] duration-300 hover:border-primary/60 hover:text-primary active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    {link.label}
                    <ArrowUpRight
                      className="size-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </nav>

              <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-foreground/75">
                <MapPin
                  className="size-3.5 text-primary/80"
                  aria-hidden="true"
                />
                {contact.location}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
