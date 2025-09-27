import Link from "next/link";

export function ValueProps() {
  return (
    <section id="solution" className="bg-background">
      <div className="mx-auto max-w-3xl px-4 py-12 md:py-16">
        <h2 className="font-serif text-2xl md:text-3xl">
          You don&apos;t want a writer
        </h2>
        <p className="mt-3 max-w-prose leading-relaxed text-foreground/80">
          You want a strategist who understands psychology and product
          UX—someone who can align message, structure, and design so readers
          act.
        </p>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-md border border-border/60 p-4 text-center">
            <div className="text-sm font-medium">More people reading</div>
            <p className="mt-1 text-xs text-foreground/70">
              Clarity beats cleverness.
            </p>
          </div>
          <div className="rounded-md border border-border/60 p-4 text-center">
            <div className="text-sm font-medium">More people converting</div>
            <p className="mt-1 text-xs text-foreground/70">
              Structure drives action.
            </p>
          </div>
          <div className="rounded-md border border-border/60 p-4 text-center">
            <div className="text-sm font-medium">More life in your brand</div>
            <p className="mt-1 text-xs text-foreground/70">
              A point‑of‑view people remember.
            </p>
          </div>
        </div>
        <Link
          href="#contact"
          className="mt-6 inline-block rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
        >
          Talk with me
        </Link>
      </div>
    </section>
  );
}
