import Link from "next/link";
import { portfolioConfig } from "@/config/portfolio";
import { CrownIcon } from "@/components/icons/MedievalIcons";

export default function Footer() {
  const { personal, navItems, contact } = portfolioConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
        {/* Brand */}
        <div className="flex items-start gap-3">
          <CrownIcon className="mt-0.5 size-4 shrink-0 text-primary/70" />
          <div className="flex flex-col gap-1">
            <p className="font-heading text-sm font-semibold tracking-wide text-foreground">
              {personal.name}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              {personal.title}
            </p>
            <p className="mt-1 font-mono text-[10px] text-muted-foreground/55">
              © {year} {personal.name}. All rights reserved.
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-5"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Social */}
        <nav aria-label="Footer social links" className="flex items-center gap-4">
          {contact.social.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.ariaLabel}
              className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
