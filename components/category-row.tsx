"use client"

import { Dumbbell, Mail, Map, FileBarChart2, Globe } from "lucide-react"

const items = [
  { icon: Globe, label: "websites" },
  { icon: FileBarChart2, label: "lead gens" },
  { icon: Mail, label: "emails" },
  { icon: Dumbbell, label: "decks" },
  { icon: Map, label: "roadmaps" },
]

export function CategoryRow() {
  return (
    <section className="border-b border-t border-border/60 bg-background/80">
      <div className="mx-auto grid max-w-6xl grid-cols-5 gap-4 px-4 py-6 text-center text-xs uppercase tracking-wide text-foreground/80">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border/60">
              <Icon className="h-4 w-4" aria-hidden />
            </span>
            {label}
          </div>
        ))}
      </div>
    </section>
  )
}
