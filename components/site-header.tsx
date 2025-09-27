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
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link
          href="/"
          className="font-serif text-xl tracking-wide"
          aria-label="Home"
        >
          {/* Replace with your name */}
          AD
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-4 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "text-sm text-foreground/80 hover:text-foreground transition-colors",
                (pathname === l.href ||
                  (l.href !== "/" && pathname?.startsWith(l.href))) &&
                  "text-foreground"
              )}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="#contact"
            className="ml-2 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground"
          >
            talk
          </Link>
        </nav>
      </div>
    </header>
  );
}
