import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { CategoryRow } from "@/components/category-row";
import { SectionDivider } from "@/components/section-divider";
import { PromoStats } from "@/components/promo-stats";
import { Footer } from "@/components/footer";
import { projects } from "@/lib/projects";
import { ProjectCard } from "@/components/project-card";
import { AboutSection } from "@/components/about-section";
import { ReelsGrid } from "@/components/reels-grid";
import { AcademicSection } from "@/components/academic-section";

export default function HomePage() {
  return (
    <main>
      <SiteHeader />
      <div className="section-bg-primary">
        <Hero />
      </div>
      <div className="section-bg-secondary">
        <AboutSection />
      </div>
      <div className="section-bg-primary">
        <CategoryRow />
        <PromoStats />
        <SectionDivider />
      </div>
      <div className="section-bg-tertiary">
        <section
          id="selected-work"
          className="mx-auto max-w-7xl px-6 pb-24 pt-16"
        >
          <div className="mb-12 flex items-center justify-between">
            <h2 className="font-sans text-4xl md:text-5xl font-bold tracking-tight">
              Selected Work
            </h2>
            <a
              href="https://www.figma.com/@yourhandle"
              target="_blank"
              rel="noreferrer noopener"
              className="text-sm font-medium text-foreground/60 hover:text-primary transition-colors border-b border-transparent hover:border-primary/50"
            >
              View on Figma →
            </a>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <ProjectCard key={p.title} {...p} />
            ))}
          </div>
        </section>
      </div>
      <div className="section-bg-primary">
        <ReelsGrid />
      </div>
      <AcademicSection />
      <div className="section-bg-secondary">
        <SectionDivider flip />
      </div>
      <Footer />
    </main>
  );
}
