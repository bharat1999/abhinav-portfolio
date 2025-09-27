export function PromoStats() {
  return (
    <section className="bg-[oklch(0.12_0_0)] py-10 text-foreground">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-foreground/80">
          A self‑promo moment…
        </h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-3">
          <div className="rounded-md border border-border/40 p-4">
            <div className="text-xs opacity-70">Platform</div>
            <div className="mt-1 text-lg font-medium">Instagram</div>
            <div className="mt-2 text-sm text-foreground/80">
              Monthly Reach 100K+
            </div>
          </div>
          <div className="rounded-md border border-border/40 p-4">
            <div className="text-xs opacity-70">Brands Collaborated With</div>
            <div className="mt-1 text-lg font-medium">20+</div>
            <div className="mt-2 text-sm text-foreground/80">
              Bellavita, MyProtein, Avatar, The Man Company
            </div>
          </div>
          <div className="rounded-md border border-border/40 p-4">
            <div className="text-xs opacity-70">Impact</div>
            <div className="mt-1 text-lg font-medium">
              Conversion‑focused Customized UI
            </div>
            <div className="mt-2 text-sm text-foreground/80">
              Designed landing pages & flows that drove 2x more signups and 30%+
              higher engagement for clients.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
