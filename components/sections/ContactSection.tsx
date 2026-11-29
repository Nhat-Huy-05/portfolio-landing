import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { RavenIcon } from "@/components/icons/MedievalIcons";
import Reveal from "@/components/motion/Reveal";

export default function ContactSection() {
  const { contact } = portfolioConfig;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-20 overflow-hidden py-24 sm:py-32"
    >
      {/* ── Restrained watchtower & raven backdrop ─────────────── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
        <Image
          src="/images/contact-raven.jpg"
          alt=""
          fill
          loading="lazy"
          sizes="100vw"
          quality={80}
          className="object-cover object-right opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          {/* ── Section label ────────────────────────────────────── */}
          <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
            <RavenIcon className="size-4 text-primary" />
            <span>V · Send a Raven</span>
          </p>

          {/* ── Heading + sub ─────────────────────────────────────── */}
          <div className="grid gap-10 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <h2
                id="contact-heading"
                className="font-heading text-5xl font-semibold leading-tight tracking-wide text-foreground sm:text-6xl lg:text-7xl"
              >
                {contact.title}
              </h2>
              <p className="mt-5 max-w-lg text-base leading-7 text-foreground/75">
                {contact.subtitle}
              </p>
            </div>

            {/* Primary CTA — email */}
            <a
              href={`mailto:${contact.email}`}
              aria-label={`Send email to ${contact.email}`}
              className={cn(
                buttonVariants({ size: "lg" }),
                "group h-12 gap-3 rounded-none border border-primary/40 px-6 font-mono text-xs uppercase tracking-widest transition-all duration-300 hover:shadow-[0_0_24px_-6px_rgba(166,139,91,0.45)] sm:mb-1"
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

          {/* ── Divider ───────────────────────────────────────────── */}
          <div className="kingdom-divider my-10" role="separator" aria-hidden="true" />

          {/* ── Social links + location ───────────────────────────── */}
          <div className="flex flex-wrap items-center justify-between gap-6">
            {/* Social links */}
            <nav aria-label="Social links" className="flex flex-wrap items-center gap-6">
              {contact.social.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.ariaLabel}
                  className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-foreground/75 transition-colors hover:text-primary"
                >
                  {link.label}
                  <ArrowUpRight
                    className="size-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </nav>

            {/* Location */}
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              <MapPin className="size-3.5 text-primary/60" aria-hidden="true" />
              {contact.location}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
