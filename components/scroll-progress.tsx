"use client";

import React, { useEffect, useState } from "react";

function ScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollPx = document.documentElement.scrollTop;
      const winHeightPx =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scrolled = (scrollPx / winHeightPx) * 100;

      setScrollProgress(scrolled);
      setIsVisible(scrollPx > 100); // Show progress bars after scrolling 100px
    };

    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    updateScrollProgress(); // Initial call

    return () => window.removeEventListener("scroll", updateScrollProgress);
  }, []);

  return (
    <>
      {/* Top Progress Bar */}
      <div
        className={`fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent transition-opacity duration-300 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          className="h-full bg-gradient-to-r from-primary to-primary/80 shadow-sm transition-all duration-200 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Side Progress Bar */}
      <div
        className={`fixed right-6 top-1/2 -translate-y-1/2 z-50 transition-all duration-300 hidden lg:block ${
          isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
        }`}
      >
        <div className="relative h-40 w-[2px] bg-border/20 rounded-full overflow-hidden">
          <div
            className="absolute bottom-0 w-full bg-gradient-to-t from-primary to-primary/80 rounded-full transition-all duration-200 ease-out"
            style={{ height: `${scrollProgress}%` }}
          />
        </div>
      </div>

      {/* Progress Percentage Indicator */}
      <div
        className={`fixed right-6 bottom-6 z-50 transition-all duration-300 hidden lg:flex items-center justify-center w-14 h-14 bg-background/90 backdrop-blur-md border border-border/20 rounded-full text-xs font-medium text-foreground/80 shadow-lg hover:shadow-xl hover:scale-105 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <span className="font-mono">{Math.round(scrollProgress)}%</span>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed right-6 bottom-24 z-50 transition-all duration-300 hidden lg:flex items-center justify-center w-12 h-12 bg-primary/90 hover:bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl hover:scale-105 ${
          scrollProgress > 20
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        aria-label="Scroll to top"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </button>
    </>
  );
}

export default ScrollProgress;
export { ScrollProgress };
