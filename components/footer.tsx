import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border/30 bg-muted/20">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <div className="space-y-6">
          <h2 className="font-sans text-4xl md:text-5xl font-bold tracking-tight">
            Let's Create Something Amazing
          </h2>
          <p className="max-w-prose text-lg leading-relaxed text-foreground/70 font-light">
            Ready to bring your vision to life? I'm passionate about
            collaborating on projects that push the boundaries of digital design
            and create meaningful user experiences.
          </p>
          <div className="flex gap-4">
            <Button
              asChild
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-base font-medium rounded-xl"
            >
              <a href="mailto:abhinavdagar11@gmail.com" aria-label="Email me">
                Get in Touch
              </a>
            </Button>
            <Button
              variant="outline"
              asChild
              className="border-border/50 px-8 py-3 text-base font-medium rounded-xl hover:border-primary/50"
            >
              <a href="#" aria-label="Call me">
                Schedule Call
              </a>
            </Button>
          </div>
        </div>
        <div className="space-y-8">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Connect
            </h3>
            <div className="grid gap-3">
              <Link
                href="https://www.linkedin.com/in/abhinav-dagar-831b92346/"
                target="_blank"
                className="text-foreground/60 hover:text-primary transition-colors font-medium"
              >
                LinkedIn →
              </Link>
              <Link
                href="https://www.figma.com/@yourhandle"
                target="_blank"
                className="text-foreground/60 hover:text-primary transition-colors font-medium"
              >
                Figma →
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-8 border-t border-border/30">
        <div className="flex justify-between items-center text-sm text-foreground/50">
          <p>© {new Date().getFullYear()} Portfolio. All rights reserved.</p>
          <p>Designed with passion for great UX</p>
        </div>
      </div>
    </footer>
  );
}
