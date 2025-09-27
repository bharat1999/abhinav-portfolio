import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { CategoryRow } from "@/components/category-row"
import { SectionDivider } from "@/components/section-divider"
import { PromoStats } from "@/components/promo-stats"
import { ValueProps } from "@/components/value-props"
import { Footer } from "@/components/footer"
import { projects } from "@/lib/projects"
import { ProjectCard } from "@/components/project-card"
import { AboutSection } from "@/components/about-section"
import { ReelsGrid } from "@/components/reels-grid"

export default function HomePage() {
  return (
    <main>
      <SiteHeader />
      <Hero />
      <AboutSection />
      <CategoryRow />
      <PromoStats />
      <SectionDivider />
      <section id="selected-work" className="mx-auto max-w-6xl px-4 pb-16 pt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-serif text-2xl">Selected work</h2>
          <a
            href="https://www.figma.com/@yourhandle"
            target="_blank"
            rel="noreferrer noopener"
            className="text-sm text-foreground/70 underline underline-offset-4 hover:text-foreground"
          >
            See more on Figma
          </a>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.title} {...p} />
          ))}
        </div>
      </section>
      <ReelsGrid />
      <SectionDivider flip />
      <ValueProps />
      <Footer />
    </main>
  )
}
