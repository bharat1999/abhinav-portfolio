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
    <div className="absolute inset-0 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/90" />

      {/* Animated gradient orbs */}
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-primary/20 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float-slow" />
      <div className="absolute -bottom-40 left-1/3 w-72 h-72 bg-primary/15 rounded-full blur-3xl animate-bounce-slow" />

      {/* Geometric grid overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:50px_50px] animate-grid-move" />
      </div>

      {/* 3D floating elements container */}
      <div ref={containerRef} className="absolute inset-0" />

      {/* Fitness-themed floating icons */}
      <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-primary/30 rotate-45 animate-spin-slow" />
      <div className="absolute top-3/4 right-1/4 w-6 h-6 bg-primary/20 rounded-full animate-bounce-slow" />
      <div className="absolute top-1/2 left-1/6 w-3 h-8 bg-primary/25 rounded-full animate-pulse-slow" />

      {/* Design-themed elements */}
      <div className="absolute top-1/3 right-1/3 w-8 h-8 border-2 border-primary/30 rotate-45 animate-spin-reverse" />
      <div className="absolute bottom-1/4 left-1/2 w-6 h-6 bg-gradient-to-r from-primary/20 to-transparent rounded-full animate-float-slow" />
    </div>
  );
}
