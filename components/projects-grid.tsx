import Image from "next/image"
import Link from "next/link"
import { homeProjects } from "@/lib/home-projects"
import { SectionHeading } from "./section-heading"

export default function ProjectsGrid() {
  return (
    <section id="work" className="bg-background text-foreground" aria-labelledby="work-heading">
      <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <SectionHeading id="work-heading" title="Selected Figma Work" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {homeProjects.map((p) => (
            <Link
              key={p.title}
              href={p.figmaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-lg border border-border overflow-hidden hover:border-foreground/50 transition-colors"
              aria-label={`Open Figma case study: ${p.title}`}
            >
              <div className="relative aspect-[4/3] bg-muted">
                <Image
                  src={p.thumbUrl || "/placeholder.svg?height=640&width=960&query=figma%20preview%20dark"}
                  alt={p.title}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
              </div>
              <div className="p-4">
                <h3 className="text-base font-medium">{p.title}</h3>
                {p.description ? <p className="mt-1 text-sm text-muted-foreground">{p.description}</p> : null}
                {p.tags?.length ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
