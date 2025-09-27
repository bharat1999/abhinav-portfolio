import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border/70">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-2 md:py-16">
        <div>
          <h2 className="font-serif text-2xl md:text-3xl">Let’s work together</h2>
          <p className="mt-3 max-w-prose leading-relaxed text-foreground/80">
            If you’d like to discuss a product challenge or a brand collab, I’m always down to chat.
          </p>
          <Button asChild className="mt-4 bg-primary text-primary-foreground hover:opacity-90">
            <a href="mailto:hello@example.com" aria-label="Email me">
              Email me
            </a>
          </Button>
        </div>
        <div className="grid gap-2 text-sm">
          <div className="opacity-70">Social</div>
          <Link href="https://instagram.com/yourhandle" target="_blank" className="underline underline-offset-4">
            Instagram
          </Link>
          <Link href="https://tiktok.com/@yourhandle" target="_blank" className="underline underline-offset-4">
            TikTok
          </Link>
          <Link href="https://www.figma.com/@yourhandle" target="_blank" className="underline underline-offset-4">
            Figma
          </Link>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-8 text-xs text-foreground/60">
        © {new Date().getFullYear()} Your Name
      </div>
    </footer>
  )
}
