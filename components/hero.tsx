"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Animated3DBackground } from "./animated-3d-background";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!backgroundRef.current) return;

      const scrolled = window.scrollY;
      const rate = scrolled * -0.5; // Parallax speed

      backgroundRef.current.style.transform = `translate3d(0, ${rate}px, 0)`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative mx-auto max-w-none h-screen border-b border-border/30 overflow-hidden flex items-center"
      aria-label="Hero"
    >
      {/* Parallax Background */}
      <div
        ref={backgroundRef}
        className="absolute inset-0 will-change-transform"
        style={{ transform: "translate3d(0, 0, 0)" }}
      >
        <Animated3DBackground />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 w-full">
        <div className="max-w-4xl">
          <p className="mb-6 text-sm font-medium tracking-wide text-primary uppercase animate-fade-in">
            UI/UX Designer
          </p>
          <h1 className="font-sans text-6xl md:text-8xl lg:text-9xl font-bold leading-none text-balance tracking-tighter animate-slide-up">
            <span className="block text-foreground">Crafting</span>
            <span className="block text-foreground/60">
              Digital <span className="text-primary">Excellence</span>
            </span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg md:text-xl leading-relaxed text-foreground/70 font-light animate-fade-in-delay">
            Minimalist design philosophy meets strategic thinking. I create
            intuitive interfaces that drive engagement and deliver exceptional
            user experiences.
          </p>
          <div className="mt-10 flex items-center gap-4 animate-fade-in-delay-2">
            <Link
              href="#contact"
              className="group relative overflow-hidden rounded-xl bg-primary px-8 py-4 text-base font-medium text-primary-foreground transition-all hover:scale-105"
              aria-label="Get in touch"
            >
              <span className="relative z-10">Get in touch</span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80 transition-opacity group-hover:opacity-80" />
            </Link>
            <Link
              href="/#selected-work"
              className="group rounded-xl border border-border/50 px-8 py-4 text-base font-medium text-foreground/80 hover:text-foreground hover:border-border transition-all"
              aria-label="View my work"
            >
              View my work
            </Link>
          </div>
        </div>
      </div>

      {/* Animated Concentric Circles */}
      <div className="pointer-events-none absolute top-1/2 right-10 hidden select-none lg:block z-10">
        <div className="relative flex items-center justify-center">
          {/* Outer circle */}
          <div className="absolute w-96 h-96 border border-primary/20 rounded-full animate-pulse-concentric" />
          {/* Middle circle */}
          <div
            className="absolute w-64 h-64 border border-primary/30 rounded-full animate-pulse-concentric"
            style={{ animationDelay: "1s" }}
          />
          {/* Inner circle */}
          <div
            className="absolute w-32 h-32 border border-primary/40 rounded-full animate-pulse-concentric"
            style={{ animationDelay: "2s" }}
          />
          {/* Center dot */}
          <div
            className="absolute w-4 h-4 bg-primary/50 rounded-full animate-pulse-concentric"
            style={{ animationDelay: "3s" }}
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2 animate-bounce-slow">
          <span className="text-xs text-foreground/50 uppercase tracking-wider">
            Scroll
          </span>
          <div className="w-px h-8 bg-gradient-to-b from-primary/50 to-transparent" />
        </div>
      </div>
    </section>
  );
}
