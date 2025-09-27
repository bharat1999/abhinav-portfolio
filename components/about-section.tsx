"use client"

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-6">
        <h2 className="text-pretty text-2xl md:text-3xl font-semibold text-foreground">About</h2>
        <div className="mt-2 h-px w-12 bg-foreground/30" />
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 leading-7 text-muted-foreground">
          <p className="leading-relaxed">
            I’m a UI/UX designer and fitness creator. I design clean, conversion‑focused products, and I share tactical
            training content that fits real life.
          </p>
          <p className="mt-4 leading-relaxed">
            My process blends product thinking, visual clarity, and tight execution. On the creator side, I apply the
            same rigor to programming and form mechanics.
          </p>
        </div>
        <div className="rounded-lg border border-border p-4">
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <span className="text-foreground">8+ yrs</span> in product design
            </li>
            <li>
              <span className="text-foreground">1M+</span> monthly reel views
            </li>
            <li>
              <span className="text-foreground">Tools:</span> Figma, Notion, Recharts
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
