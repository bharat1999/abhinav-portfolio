import Link from "next/link";
import Image from "next/image";
import { Animated3DBackground } from "./animated-3d-background";

export function Hero() {
  return (
    <section
      className="relative mx-auto max-w-none border-b border-border/60 overflow-hidden"
      aria-label="Hero"
    >
      {/* Animated 3D Background */}
      <Animated3DBackground />
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 md:py-24">
        <p className="mb-3 text-xs uppercase tracking-wide text-foreground/60">
          copy + product
        </p>
        <h1 className="font-serif text-5xl leading-tight md:text-7xl text-balance">
          <span className="block">
            Stop <span className="opacity-90">rambling.</span>
          </span>
          <span className="block">
            Start <span className="text-primary">persuading.</span>
          </span>
        </h1>
        <p className="mt-4 max-w-xl text-sm md:text-base leading-relaxed text-foreground/80">
          Copywriting and product UX that move readers to “yes.” I blend UI/UX
          systems with fitness‑sharp discipline.
        </p>
        <div className="mt-6 flex items-center gap-3">
          <Link
            href="#contact"
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
            aria-label="Talk with me"
          >
            Talk with me
          </Link>
          <Link
            href="/#selected-work"
            className="rounded-md border border-border/70 px-4 py-2 text-sm"
            aria-label="See portfolio"
          >
            See portfolio
          </Link>
        </div>
      </div>

      {/* Illustration pinned on larger screens */}
      <div className="pointer-events-none absolute bottom-0 right-4 hidden select-none md:block z-10">
        <Image
          src="/images/hand-pen.jpg"
          alt=""
          width={420}
          height={520}
          priority
          className="translate-y-6 opacity-90"
        />
      </div>
    </section>
  );
}
