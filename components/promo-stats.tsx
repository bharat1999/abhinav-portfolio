export function PromoStats() {
  return (
    <section className="bg-[oklch(0.12_0_0)] py-10 text-foreground">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-foreground/80">A self‑promo moment…</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-3">
          <div className="rounded-md border border-border/40 p-4">
            <div className="text-xs opacity-70">Platform</div>
            <div className="mt-1 text-lg font-medium">Upwork / LinkedIn</div>
            <div className="mt-2 text-sm text-foreground/80">Top‑rated, 85+ recommendations</div>
          </div>
          <div className="rounded-md border border-border/40 p-4">
            <div className="text-xs opacity-70">Content</div>
            <div className="mt-1 text-lg font-medium">220+ pieces shipped</div>
            <div className="mt-2 text-sm text-foreground/80">Websites, emails, decks, lead magnets</div>
          </div>
          <div className="rounded-md border border-border/40 p-4">
            <div className="text-xs opacity-70">Impact</div>
            <div className="mt-1 text-lg font-medium">Conversion‑focused</div>
            <div className="mt-2 text-sm text-foreground/80">Clear voice, measurable outcomes</div>
          </div>
        </div>
      </div>
    </section>
  )
}
