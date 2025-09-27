import { cn } from "@/lib/utils"

export function SectionHeading({
  id,
  title,
  className,
}: {
  id?: string
  title: string
  className?: string
}) {
  return (
    <div id={id} className={cn("mb-8", className)}>
      <h2 className="text-pretty text-2xl md:text-3xl font-semibold text-foreground">{title}</h2>
      <div className="mt-2 h-px w-12 bg-foreground/30" />
    </div>
  )
}
