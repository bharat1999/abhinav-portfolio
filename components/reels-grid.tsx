"use client";

import { homeReels } from "@/lib/home-reels";
import { ReelCard } from "./reel-card";

export function ReelsGrid() {
  return (
    <section id="reels" className="mx-auto max-w-6xl px-4 pb-16 pt-10">
      <div className="mb-6">
        <h2 className="text-pretty text-2xl md:text-3xl font-semibold text-foreground">
          Reels
        </h2>
        <div className="mt-2 h-px w-12 bg-foreground/30" />
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {homeReels.map((r) => (
          <ReelCard key={r.title} {...r} />
        ))}
      </div>
    </section>
  );
}
