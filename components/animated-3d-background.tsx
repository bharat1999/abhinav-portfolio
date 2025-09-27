"use client";

import { useEffect, useRef, useState } from "react";

export function Animated3DBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Use Intersection Observer for performance
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    const container = containerRef.current;
    if (container) {
      observer.observe(container);
    }

    return () => {
      if (container) {
        observer.unobserve(container);
      }
    };
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !isVisible) return;

    // Create floating elements dynamically only when visible
    const createFloatingElement = (
      type: "cube" | "sphere" | "triangle" | "dumbbell" | "grid",
      delay: number
    ) => {
      const element = document.createElement("div");
      element.className = `floating-element floating-${type}`;
      element.style.animationDelay = `${delay}s`;
      element.style.willChange = "transform"; // Optimize for animations

      // Random positioning
      element.style.left = `${Math.random() * 100}%`;
      element.style.top = `${Math.random() * 100}%`;

      container.appendChild(element);

      return element;
    };

    // Create multiple floating elements
    const elements: HTMLElement[] = [];

    // Create various 3D elements (reduced count for better performance)
    for (let i = 0; i < 6; i++) {
      const types: Array<"cube" | "sphere" | "triangle" | "dumbbell" | "grid"> =
        ["cube", "sphere", "triangle", "dumbbell", "grid"];
      const type = types[i % types.length];
      const delay = i * 2;
      elements.push(createFloatingElement(type, delay));
    }

    // Cleanup function
    return () => {
      elements.forEach((el) => el.remove());
    };
  }, [isVisible]);

  return (
    <div className="absolute inset-0 overflow-hidden h-[120vh]">
      {/* Minimalist gradient background - extended for parallax */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/98 to-background/95" />

      {/* Subtle animated gradient orbs for depth - positioned for parallax */}
      <div className="absolute -top-80 -left-80 w-[600px] h-[600px] bg-primary/6 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute top-1/4 -right-80 w-[700px] h-[700px] bg-primary/4 rounded-full blur-3xl animate-float-slow" />
      <div className="absolute -bottom-80 left-1/5 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl animate-bounce-slow" />

      {/* Enhanced geometric grid for parallax */}
      <div className="absolute inset-0 opacity-3">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] animate-grid-move" />
      </div>

      {/* Floating elements with different parallax speeds */}
      <div ref={containerRef} className="absolute inset-0" />

      {/* Layered minimalist elements for depth */}
      <div className="absolute top-1/6 left-1/6 w-3 h-3 bg-primary/15 rounded-full animate-pulse-slow" />
      <div className="absolute top-5/6 right-1/6 w-4 h-4 bg-primary/12 rounded-full animate-bounce-slow" />
      <div className="absolute top-3/5 left-1/8 w-1 h-8 bg-primary/8 rounded-full animate-pulse-slow" />

      {/* Geometric shapes with enhanced visibility */}
      <div className="absolute top-1/5 right-1/5 w-8 h-8 border border-primary/12 rotate-45 animate-spin-reverse" />
      <div className="absolute bottom-1/4 left-3/5 w-6 h-6 bg-gradient-to-r from-primary/8 to-transparent rounded-full animate-float-slow" />

      {/* Additional parallax elements */}
      <div className="absolute top-2/5 left-4/5 w-12 h-px bg-primary/8 animate-pulse-slow" />
      <div className="absolute bottom-2/5 right-1/4 w-px h-12 bg-primary/8 animate-pulse-slow" />

      {/* Extra depth elements */}
      <div
        className="absolute top-1/3 left-1/2 w-2 h-2 bg-primary/20 rounded-full animate-float-slow"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute bottom-1/3 right-2/3 w-5 h-5 border border-primary/10 rounded-full animate-pulse-slow"
        style={{ animationDelay: "1.5s" }}
      />
    </div>
  );
}
