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

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 top-0 z-50 flex justify-center transition-all duration-300",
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
          className="group flex items-center gap-3 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
        >
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center border border-primary/35 bg-background/60 text-primary transition-all duration-300 group-hover:border-primary group-hover:shadow-[0_0_16px_-4px_rgba(166,139,91,0.4)]"
          >
            <CrestIcon className="size-4" />
          </span>
          <span className="hidden font-heading text-xs font-semibold uppercase tracking-[0.18em] text-foreground/85 transition-colors group-hover:text-primary sm:block">
            {portfolioConfig.personal.nickname}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden md:flex md:items-center md:gap-2">
          {portfolioConfig.navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-3 bottom-0 h-px origin-left scale-x-0 bg-primary/70 transition-transform duration-300 group-hover:scale-x-100"
              />
            </Link>
          ))}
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
                  {portfolioConfig.navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="border-b border-border py-4 font-heading text-lg font-medium text-foreground transition-colors hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  ))}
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
