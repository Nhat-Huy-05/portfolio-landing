"use client";

import * as React from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CrestIcon } from "@/components/icons/MedievalIcons";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const SECTION_IDS = ["hero", "about", "skills", "projects", "contact"] as const;

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState<string>("hero");

  React.useEffect(() => {
    const intersecting = new Set<string>();

    const pickActiveSection = () => {
      if (window.scrollY < 80) {
        setActiveSection((prev) => (prev === "hero" ? prev : "hero"));
        return;
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActiveSection((prev) => (prev === "contact" ? prev : "contact"));
        return;
      }

      if (intersecting.size === 0) return;

      // Pick the intersecting section closest to the center of the
      // -35% 0px -45% 0px observation band (~45% of viewport height).
      const targetY = window.innerHeight * 0.45;
      let bestId: string | null = null;
      let bestDistance = Infinity;

      for (const id of SECTION_IDS) {
        if (!intersecting.has(id)) continue;
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const dist =
          targetY < rect.top
            ? rect.top - targetY
            : targetY > rect.bottom
              ? targetY - rect.bottom
              : 0;
        if (dist < bestDistance) {
          bestDistance = dist;
          bestId = id;
        }
      }

      if (bestId) {
        setActiveSection((prev) => (prev === bestId ? prev : bestId));
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            intersecting.add(entry.target.id);
          } else {
            intersecting.delete(entry.target.id);
          }
        }
        pickActiveSection();
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0 }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    const onScroll = () => {
      const nextScrolled = window.scrollY > 40;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
      pickActiveSection();
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 top-0 z-50 flex justify-center transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled
          ? "border-b border-border bg-background/95 backdrop-blur-sm"
          : "bg-gradient-to-b from-background/80 to-transparent"
      )}
    >
      <header className="flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        {/* Brand — heraldic crest mark */}
        <Link
          href="#hero"
          aria-label="Back to top"
          className={cn(
            "group flex items-center gap-3 text-sm font-medium text-foreground/80 transition-colors duration-200 hover:text-primary",
            FOCUS_RING
          )}
        >
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center border border-primary/35 bg-background/60 text-primary transition-[border-color,box-shadow] duration-300 group-hover:border-primary group-hover:shadow-[0_0_16px_-4px_rgba(166,139,91,0.4)]"
          >
            <CrestIcon className="size-4" />
          </span>
          <span className="hidden font-heading text-xs font-semibold uppercase tracking-[0.18em] text-foreground/85 transition-colors duration-200 group-hover:text-primary sm:block">
            {portfolioConfig.personal.nickname}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden md:flex md:items-center md:gap-2">
          {portfolioConfig.navItems.map((item) => {
            const isActive = activeSection === item.href.replace("#", "");
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "group relative px-3 py-1.5 font-mono text-xs uppercase tracking-widest transition-colors duration-200",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                  FOCUS_RING
                )}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-3 bottom-0 h-px origin-left transition-transform duration-300",
                    isActive
                      ? "scale-x-100 bg-primary"
                      : "scale-x-0 bg-primary/70 group-hover:scale-x-100"
                  )}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <Link
            href="#contact"
            className={cn(
              buttonVariants({ size: "sm", variant: "outline" }),
              "hidden h-8 gap-2 rounded-none border-primary/35 font-mono text-xs uppercase tracking-widest text-primary transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground sm:inline-flex"
            )}
          >
            Send a Raven
          </Link>

          {/* Mobile Menu Drawer */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Open navigation menu"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <Menu className="size-5" />
                  </Button>
                }
              />
              <SheetContent
                side="right"
                className="flex flex-col gap-6 border-border bg-background p-6"
              >
                <SheetHeader className="text-left">
                  <SheetTitle className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
                    <CrestIcon className="size-4" />
                    <span>Navigation</span>
                  </SheetTitle>
                </SheetHeader>

                <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                  {portfolioConfig.navItems.map((item) => {
                    const isActive = activeSection === item.href.replace("#", "");
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={isActive ? "location" : undefined}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "border-b border-border py-4 font-heading text-lg font-medium transition-colors duration-200 hover:text-primary",
                          isActive ? "text-primary" : "text-foreground",
                          FOCUS_RING
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>

                <div className="mt-auto border-t border-border pt-6">
                  <Link
                    href="#contact"
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      buttonVariants(),
                      "w-full justify-center rounded-none border-primary/30 font-mono text-xs uppercase tracking-widest"
                    )}
                  >
                    Send a Raven
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </div>
  );
}
