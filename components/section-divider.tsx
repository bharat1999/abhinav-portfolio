export function SectionDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div
      className={`h-6 w-full bg-[radial-gradient(100%_12px_at_50%_0,transparent_50%,var(--color-background)_51%)] ${
        flip ? "rotate-180" : ""
      }`}
      aria-hidden
    />
  )
}
