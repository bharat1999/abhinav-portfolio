"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/#selected-work", label: "portfolio" },
  { href: "/#about", label: "about" },
];

export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-border/30 bg-background/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-sans text-lg font-semibold tracking-tight hover:text-primary transition-colors"
          aria-label="Home"
        >
          Portfolio
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "text-sm font-medium text-foreground/70 hover:text-foreground transition-colors relative",
                (pathname === l.href ||
                  (l.href !== "/" && pathname?.startsWith(l.href))) &&
                  "text-foreground after:absolute after:bottom-[-4px] after:left-0 after:right-0 after:h-[1px] after:bg-primary"
              )}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="#contact"
            className="ml-4 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
